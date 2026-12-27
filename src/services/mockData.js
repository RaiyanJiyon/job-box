const storagePrefix = 'jobbox-demo-v1';

const collections = {
    jobs: '/job.json',
    users: '/users.json',
    applications: '/applications.json',
    savedJobs: '/saved-jobs.json',
};

const seedRequests = new Map();

const readCollection = async (name) => {
    const file = collections[name];
    if (!file) {
        throw new Error(`Unknown local data collection: ${name}`);
    }

    const storageKey = `${storagePrefix}:${name}`;
    const stored = localStorage.getItem(storageKey);
    if (stored !== null) {
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) {
            throw new Error(`Stored local data for "${name}" is not an array.`);
        }
        return parsed;
    }

    let seedRequest = seedRequests.get(name);
    if (!seedRequest) {
        seedRequest = fetch(file)
            .then(async (response) => {
                if (!response.ok) {
                    throw new Error(`Unable to load local seed data from ${file} (${response.status}).`);
                }
                const data = await response.json();
                if (!Array.isArray(data)) {
                    throw new Error(`Local seed data in ${file} must be an array.`);
                }
                return data;
            })
            .catch((error) => {
                seedRequests.delete(name);
                throw error;
            });
        seedRequests.set(name, seedRequest);
    }

    const seeded = await seedRequest;
    localStorage.setItem(storageKey, JSON.stringify(seeded));
    return seeded;
};

const writeCollection = async (name, values) => {
    if (!Array.isArray(values)) {
        throw new Error(`Local data for "${name}" must be an array.`);
    }
    localStorage.setItem(`${storagePrefix}:${name}`, JSON.stringify(values));
    return values;
};

const createId = (prefix) => {
    const uniqueId = globalThis.crypto?.randomUUID?.() ?? `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
    return `${prefix}-${uniqueId}`;
};

export const getJobs = () => readCollection('jobs');

export const getFeaturedJobs = async () => (await getJobs()).filter((job) => job.featured);

export const getJobById = async (jobId) => (await getJobs()).find((job) => job._id === jobId) ?? null;

export const searchJobs = async ({ page = 1, limit = 10, search = '', category = '' } = {}) => {
    const jobs = await getJobs();
    const query = search.trim().toLowerCase();
    const matchingJobs = jobs.filter((job) => {
        if (category && job.category !== category) {
            return false;
        }
        return !query || [
            job.position,
            job.company,
            job.category,
            job.location,
            job.description,
            ...job.skills,
        ].some((value) => value.toLowerCase().includes(query));
    });
    const totalPages = Math.max(1, Math.ceil(matchingJobs.length / limit));
    const start = (page - 1) * limit;

    return {
        data: matchingJobs.slice(start, start + limit),
        pagination: { page, limit, totalPages, totalItems: matchingJobs.length },
    };
};

export const createJob = async (jobData, ownerEmail) => {
    const jobs = await getJobs();
    const job = {
        ...jobData,
        _id: createId('job'),
        recruiterEmail: ownerEmail,
        brand: jobData.brand || jobData.company,
        postedTime: jobData.postedTime || new Date().toISOString(),
    };
    await writeCollection('jobs', [job, ...jobs]);
    return job;
};

export const deleteJob = async (jobId) => {
    const [jobs, applications, savedJobs] = await Promise.all([
        getJobs(),
        readCollection('applications'),
        readCollection('savedJobs'),
    ]);
    const nextJobs = jobs.filter((job) => job._id !== jobId);
    if (nextJobs.length === jobs.length) {
        return false;
    }

    await Promise.all([
        writeCollection('jobs', nextJobs),
        writeCollection('applications', applications.filter((application) => application.jobId !== jobId)),
        writeCollection('savedJobs', savedJobs.filter((savedJob) => savedJob.jobId !== jobId)),
    ]);
    return true;
};

export const getUsers = async (search = '') => {
    const users = await readCollection('users');
    const query = search.trim().toLowerCase();
    if (!query) {
        return users;
    }
    return users.filter((user) => [user.name, user.email, user.username]
        .some((value) => value?.toLowerCase().includes(query)));
};

export const getUserByEmail = async (email) => {
    if (!email) {
        return null;
    }
    const normalizedEmail = email.trim().toLowerCase();
    return (await readCollection('users'))
        .find((user) => user.email.toLowerCase() === normalizedEmail) ?? null;
};

export const createUser = async (userData) => {
    const users = await readCollection('users');
    const normalizedEmail = userData.email.trim().toLowerCase();
    if (users.some((user) => user.email.toLowerCase() === normalizedEmail)) {
        throw new Error('An account with this email already exists.');
    }
    const user = {
        ...userData,
        email: normalizedEmail,
        _id: createId('user'),
    };
    await writeCollection('users', [...users, user]);
    return user;
};

export const updateUser = async (email, updates) => {
    const users = await readCollection('users');
    const normalizedEmail = email.trim().toLowerCase();
    const index = users.findIndex((user) => user.email.toLowerCase() === normalizedEmail);
    if (index === -1) {
        throw new Error('The local demo account could not be found.');
    }
    users[index] = { ...users[index], ...updates };
    await writeCollection('users', users);
    return users[index];
};

export const deleteUser = async (userId) => {
    const [users, jobs, applications, savedJobs] = await Promise.all([
        readCollection('users'),
        getJobs(),
        readCollection('applications'),
        readCollection('savedJobs'),
    ]);
    const user = users.find((item) => item._id === userId);
    if (!user) {
        return false;
    }
    const ownedJobIds = new Set(jobs
        .filter((job) => job.recruiterEmail === user.email)
        .map((job) => job._id));
    await Promise.all([
        writeCollection('users', users.filter((item) => item._id !== userId)),
        writeCollection('jobs', jobs.filter((job) => job.recruiterEmail !== user.email)),
        writeCollection('applications', applications.filter((application) => (
            application.userId !== userId && !ownedJobIds.has(application.jobId)
        ))),
        writeCollection('savedJobs', savedJobs.filter((savedJob) => (
            savedJob.userId !== userId && !ownedJobIds.has(savedJob.jobId)
        ))),
    ]);
    return true;
};

export const getPostedJobs = async (recruiterEmail) => (await getJobs())
    .filter((job) => job.recruiterEmail === recruiterEmail);

export const getApplicationsForUser = async (userId) => (await readCollection('applications'))
    .filter((application) => application.userId === userId);

export const getApplicationsForRecruiter = async (recruiterEmail) => (await readCollection('applications'))
    .filter((application) => application.postedPersonEmail === recruiterEmail);

export const createApplication = async (formData, user, job) => {
    const applications = await readCollection('applications');
    if (applications.some((application) => application.userId === user._id && application.jobId === job._id)) {
        throw new Error('You have already applied for this job.');
    }
    const application = {
        ...formData,
        _id: createId('application'),
        userId: user._id,
        jobId: job._id,
        postedPersonEmail: job.recruiterEmail,
        jobCompany: job.company,
        jobPosition: job.position,
        appliedAt: new Date().toISOString(),
        status: 'Received',
    };
    await writeCollection('applications', [...applications, application]);
    return application;
};

export const deleteApplication = async (applicationId) => {
    const applications = await readCollection('applications');
    const nextApplications = applications.filter((application) => application._id !== applicationId);
    if (nextApplications.length === applications.length) {
        return false;
    }
    await writeCollection('applications', nextApplications);
    return true;
};

export const getSavedJobs = async (userId) => (await readCollection('savedJobs'))
    .filter((savedJob) => savedJob.userId === userId);

export const saveJobForUser = async (userId, job) => {
    const savedJobs = await readCollection('savedJobs');
    if (savedJobs.some((savedJob) => savedJob.userId === userId && savedJob.jobId === job._id)) {
        throw new Error('This job is already saved.');
    }
    const savedJob = {
        _id: createId('saved-job'),
        userId,
        jobId: job._id,
        jobCategory: job.category,
        jobCompany: job.company,
        jobLogo: job.logo,
        jobLocation: job.location,
        jobPosition: job.position,
        savedAt: new Date().toISOString(),
    };
    await writeCollection('savedJobs', [...savedJobs, savedJob]);
    return savedJob;
};

export const deleteSavedJob = async (savedJobId) => {
    const savedJobs = await readCollection('savedJobs');
    const nextSavedJobs = savedJobs.filter((savedJob) => savedJob._id !== savedJobId);
    if (nextSavedJobs.length === savedJobs.length) {
        return false;
    }
    await writeCollection('savedJobs', nextSavedJobs);
    return true;
};
