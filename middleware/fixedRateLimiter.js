const rateLimitStore = {};
const windowSizeInMinutes = 1;
const windowSizeInMs = windowSizeInMinutes * 60 * 1000;
const MAX_REQUESTS = 5;

setInterval(() => {
    const currentTime = Date.now();
    let deletedCount = 0;

    // Loop through all IPs in our memory store
    for (const ip in rateLimitStore) {
        const timeSinceStart = currentTime - rateLimitStore[ip].startTime;
        
        // If the window has expired, they aren't rate limited anymore, so delete them!
        if (timeSinceStart > windowSizeInMs) {
            delete rateLimitStore[ip];
            deletedCount++;
        }
    }
    
    if (deletedCount > 0) {
        console.log(`[CLEANUP] Removed ${deletedCount} expired IPs from memory.`);
    }
}, windowSizeInMs);
const rateLimiter = (req, res, next) => {

    //lets first extract the user ip
    const userIp = req.ip;
    //lets try creating a sliding window rate limiter
    const currentTime = Date.now();

    //so if it does not exist, lets create a new entry
    if (!rateLimitStore[userIp]) {
        rateLimitStore[userIp] = {
            count:1,
            startTime: currentTime,
        };
        return next();
    }
    
    //if it does exist, lets check if the window has expired
    const timeSinceStart = currentTime - rateLimitStore[userIp].startTime;
    if (timeSinceStart > windowSizeInMs) {
        //reset the count and start time
        rateLimitStore[userIp].count = 1;
        rateLimitStore[userIp].startTime = currentTime;
        return next();
    }
    //if the window has not expired, lets check if the count has exceeded the max requests
    if (rateLimitStore[userIp].count < MAX_REQUESTS) {
        // They are under the limit. Increment and allow.
        rateLimitStore[userIp].count++;
        return next();
    } else {
        // They hit the limit. Intercept and block!
        // Notice we do NOT call next() here.
        return res.status(429).json({ 
            error: "Too Many Requests", 
            message: "You have exceeded the 5 requests per minute limit." 
        });
    }
};  

// 3. Export ONLY the function, not the store
module.exports = rateLimiter;