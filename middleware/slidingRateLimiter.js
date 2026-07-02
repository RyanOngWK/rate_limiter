const rateLimitStore = {};

const rateLimiter = (req, res, next) => {
    const userIp = req.ip;
    const currentTime = Date.now();
    const WINDOW_SIZE_IN_MS = 60 * 1000;
    const MAX_REQUESTS = 5;

    // 1. Get their existing timestamps, or default to an empty array
    const userTimestamps = rateLimitStore[userIp] || [];

    // 2. The "Slide": Filter out requests older than 60 seconds
    const recentTimestamps = userTimestamps.filter(timestamp => {
        return (currentTime - timestamp) < WINDOW_SIZE_IN_MS;
    });

    // 3. Check the Limit (using array length as the count)
    if (recentTimestamps.length < MAX_REQUESTS) {
        // Under the limit: add the current time to the log
        recentTimestamps.push(currentTime);
        rateLimitStore[userIp] = recentTimestamps; 
        return next();
    } else {
        // Over the limit: block the request
        // We still save the filtered array back to clear out old data!
        rateLimitStore[userIp] = recentTimestamps; 
        return res.status(429).json({ 
            error: "Too Many Requests", 
            message: "You have exceeded the 5 requests per minute limit." 
        });
    }
};
module.exports = rateLimiter;