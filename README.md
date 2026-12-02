\# FAISAL Node.js Clock — Project \& Docker Guide



A lightweight web-based digital clock built with Node.js and containerized using Alpine Linux (`node:20-alpine`).



\---



\## 1. Project Folder Structure



```text

nodejsprojects/

├── package.json        # Node.js project metadata and npm start script

├── clock.js            # Main Node.js HTTP server displaying the FAISAL clock

└── Dockerfile          # Instructions to build the Docker container image

```

\*(Note: Ensure the manifest file is strictly named `package.json` so `npm` can recognize it.)\*



\---



\## 2. Core Project Files



\### `package.json`

```json

{

&#x20; "name": "faisal-clock",

&#x20; "version": "1.0.0",

&#x20; "description": "Web clock named FAISAL",

&#x20; "main": "clock.js",

&#x20; "scripts": {

&#x20;   "start": "node clock.js"

&#x20; }

}

```



\### `clock.js`

```javascript

const http = require('http');

const PORT = process.env.PORT || 3000;



const html = `<!DOCTYPE html>

<html lang="en">

<head>

&#x20; <meta charset="UTF-8">

&#x20; <title>FAISAL Clock</title>

&#x20; <style>

&#x20;   body {

&#x20;     margin: 0;

&#x20;     height: 100vh;

&#x20;     display: flex;

&#x20;     flex-direction: column;

&#x20;     justify-content: center;

&#x20;     align-items: center;

&#x20;     background-color: #0d1117;

&#x20;     color: #00ffcc;

&#x20;     font-family: 'Courier New', monospace;

&#x20;   }

&#x20;   .clock-card {

&#x20;     text-align: center;

&#x20;     padding: 40px 60px;

&#x20;     border: 2px solid #00ffcc;

&#x20;     border-radius: 16px;

&#x20;     box-shadow: 0 0 25px rgba(0, 255, 204, 0.2);

&#x20;     background-color: #161b22;

&#x20;   }

&#x20;   #brand {

&#x20;     font-size: 2.2rem;

&#x20;     font-weight: bold;

&#x20;     letter-spacing: 8px;

&#x20;     color: #ffffff;

&#x20;     margin-bottom: 15px;

&#x20;     text-transform: uppercase;

&#x20;   }

&#x20;   #clock {

&#x20;     font-size: 5rem;

&#x20;     font-weight: bold;

&#x20;     letter-spacing: 4px;

&#x20;   }

&#x20;   #date {

&#x20;     font-size: 1.3rem;

&#x20;     color: #8b949e;

&#x20;     margin-top: 15px;

&#x20;   }

&#x20; </style>

</head>

<body>

&#x20; <div class="clock-card">

&#x20;   <div id="brand">FAISAL</div>

&#x20;   <div id="clock">00:00:00</div>

&#x20;   <div id="date">Loading...</div>

&#x20; </div>

&#x20; <script>

&#x20;   function updateClock() {

&#x20;     const now = new Date();

&#x20;     document.getElementById('clock').textContent = now.toLocaleTimeString();

&#x20;     document.getElementById('date').textContent = now.toDateString();

&#x20;   }

&#x20;   updateClock();

&#x20;   setInterval(updateClock, 1000);

&#x20; </script>

</body>

</html>`;



const server = http.createServer((req, res) => {

&#x20; res.writeHead(200, { 'Content-Type': 'text/html' });

&#x20; res.end(html);

});



server.listen(PORT, '0.0.0.0', () => {

&#x20; console.log(`FAISAL clock running on port ${PORT}`);

});

```



\### `Dockerfile`

```dockerfile

FROM node:20-alpine



WORKDIR /app



\# Copy package.json first for better Docker layer caching

COPY package\*.json ./



\# Install dependencies

RUN npm install --omit=dev



\# Copy the application code

COPY clock.js .



EXPOSE 3000



CMD \["npm", "start"]

```



\---



\## 3. Local Compilation \& Verification



Run these commands inside your project directory (`D:\\DevOps\\DockerPractice\\nodejsprojects`) before containerizing:



```powershell

\# 1. Navigate to the project folder

cd D:\\DevOps\\DockerPractice\\nodejsprojects



\# 2. (Windows PowerShell only) Allow local npm script execution if blocked

Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned



\# 3. Verify JavaScript syntax without running the server

node --check clock.js



\# 4. Initialize project and install dependencies

npm install



\# 5. Start the clock server locally

npm start

\# Output: FAISAL clock running on port 3000

\# Open http://localhost:3000 in your browser to verify, then press Ctrl + C to stop

```



\---



\## 4. Git Workflow



\### First-Time Repository Setup

```bash

git init

git add .

git commit -m "Add FAISAL Node.js clock and Dockerfile"

git branch -M main

git remote add origin https://github.com

git push -u origin main

```



\### Pushing Updates

```bash

git add .

git commit -m "Update FAISAL clock application"

git push

```



\---



\## 5. Docker Build, Run \& Lifecycle Commands



```bash

\# 1. Build the Docker image

docker build -t clock:d .



\# 2. Verify the image was created

docker images

\# IMAGE     ID             DISK USAGE   CONTENT SIZE

\# clock:d   1e8a871f19b2   193MB        48.4MB



\# 3. Run the container in detached mode (-d) mapping host port 8000 to container port 3000

docker run -d -p 8000:3000 --name DigitalClock clock:d



\# 4. Check running containers

docker ps -a

\# CONTAINER ID   IMAGE     COMMAND                  STATUS         PORTS                    NAMES

\# bdef6d01b822   clock:d   "docker-entrypoint.s…"   Up 8 minutes   0.0.0.0:8000->3000/tcp   DigitalClock



\# 5. Open http://localhost:8000 in your browser to view the containerized clock



\# 6. View container logs

docker logs DigitalClock



\# 7. Stop and remove the container when finished

docker stop DigitalClock

docker rm DigitalClock

```



\---



\## 6. Container Inspection (`docker exec`)



Because this image uses Alpine Linux (`node:20-alpine`), use `/bin/sh` instead of `/bin/bash` (and `apk` for package management).



\### Interactive Shell Access

```bash

\# Enter the running container's shell using container name or ID

docker exec -it DigitalClock /bin/sh

\# or

docker exec -it bdef6d01b822 /bin/sh



\# Type 'exit' when done to leave without stopping the container

```



\### Diagnostic Verification Inside `/app`

```sh

/app # pwd

/app



/app # ls

clock.js           package-lock.json  package.json



/app # npm --version

10.8.2



/app # hostname

bdef6d01b822



/app # env

NODE\_VERSION=20.20.2

HOSTNAME=bdef6d01b822

YARN\_VERSION=1.22.22

SHLVL=1

HOME=/root

TERM=xterm

PATH=/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin

PWD=/app



/app # df -h

\# Displays container overlay filesystem and mounted volumes

```



\### Quick Inspection Reference Table



| Check Category | What to Verify | Command |

| :--- | :--- | :--- |

| \*\*Working Directory \& Files\*\* | Verify `WORKDIR /app` and copied files | `docker exec DigitalClock ls -la /app` |

| \*\*Running Processes\*\* | Confirm `npm` and `node clock.js` are running | `docker exec DigitalClock ps aux` |

| \*\*Runtime Versions\*\* | Check Node.js and npm versions | `docker exec DigitalClock node -v \&\& npm -v` |

| \*\*Network \& HTTP\*\* | Verify port `3000` is listening internally | `docker exec DigitalClock wget -qO- http://localhost:3000 \\| head -n 15` |

| \*\*Environment \& Time\*\* | Check environment variables and system time | `docker exec DigitalClock env \&\& date` |

| \*\*OS \& Resources\*\* | Check Alpine OS version, disk, and memory | `docker exec DigitalClock cat /etc/os-release \&\& free -m` |



\---



\## Summary Notes

\* \*\*`package.json`\*\*: Required to define metadata and run `npm start`.

\* \*\*`package-lock.json`\*\*: Automatically generated during `npm install` inside the container build.

\* \*\*`.gitignore`\*\*: Optional here since no local `node\_modules` folder was generated on the host.



