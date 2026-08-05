# The Containerized Cafe

A DevOps Mini-Project integrating Linux, Git, Node.js, and Docker.

## Project Overview
This repository contains a lightweight Node.js web application that has been securely packaged into a Docker container. It was built as a capstone project to demonstrate the seamless integration of version control, application development, and containerization.

By utilizing Docker, this application is guaranteed to run identically on any machine—eliminating the classic "it works on my machine" problem.

## Technologies Used
* **Operating System:** Red Hat Enterprise Linux (RHEL) / Alpine Linux
* **Application Framework:** Node.js (v18) & Express.js
* **Containerization:** Docker
* **Version Control:** Git & GitHub

## Key DevOps Concepts Demonstrated
1. **Docker Layer Caching:** The `Dockerfile` is highly optimized. By copying `package*.json` and installing dependencies *before* copying the application source code, Docker caches the heavy `node_modules`. Subsequent code changes build in less than a second.
2. **Production-Ready Builds:** Uses the `--omit=dev` flag to ensure only necessary production dependencies are installed, keeping the container lightweight and secure.
3. **Least Privilege & Security:** Built on top of `node:18-alpine`, a highly secure and minimal Linux distribution.
4. **Environment Isolation:** Uses `.dockerignore` to prevent local machine files from overriding container environments.

## Getting Started

### Prerequisites
You must have [Docker](https://docs.docker.com/get-docker/) installed and running on your host machine.

### 1. Clone the Repository
```bash
git clone [https://github.com/](https://github.com/)dynhsn/containerized-cafe.git
cd containerized-cafe
