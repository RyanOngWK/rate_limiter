# Express Rate Limiter (Learning Project)

A lightweight, in-memory rate limiting middleware for Express.js. 

I built this project to understand how rate limiting works under the hood.

## The Learning Journey

This project evolved in three main phases as I discovered the edge cases of rate limiting:

1. **The Fixed Window (The Starting Point)**
   I first built a simple **Fixed Window** rate limiter to understand the basic mechanics of extracting `req.ip` and blocking requests. It worked by resetting everyone's count at the top of a set time block. However, I learned this is vulnerable to the "boundary problem"—a user could spam requests at 0:59 and again at 1:01, effectively doubling their allowed limit in a matter of seconds.

2. **The Sliding Window Log (The Upgrade)**
   To fix the boundary problem, I upgraded the logic to a **Sliding Window Log**. Instead of a simple counter, the app now stores an array of precise timestamps for each IP. It actively filters out requests older than 60 seconds on every new request, ensuring the limit is strictly enforced on a rolling basis.

3. **Garbage Collection (Preventing Memory Leaks)**
   I quickly realized that saving IPs to a local JavaScript object (`const rateLimitStore = {}`) creates a memory leak—if left alone, the server's RAM would eventually fill up and crash. To solve this, I wrote an automated background process using `setInterval` that sweeps the memory store every minute and deletes expired IP records.

## Features

- **Sliding Window Accuracy:** Tracks exact request timestamps to prevent boundary exploitation.
- **Zero Dependencies:** Built entirely with native Node.js and Express.
- **Automated Memory Management:** A built-in garbage collector cleans up RAM in the background automatically.

## Getting Started

### 1. Clone the repository
```bash
git clone [https://github.com/RyanOngWK/rate_limiter.git](https://github.com/RyanOngWK/rate_limiter.git)
cd rate_limiter
