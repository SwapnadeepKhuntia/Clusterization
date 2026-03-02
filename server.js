import cluster from 'cluster';
import os from 'os';
import express from 'express';

const numCPUs = os.cpus().length;
// const numcpus =os.availableParallelism();

// console.log(numCPUs);

if (cluster.isPrimary) {
  console.log(`Primary ${process.pid} is running`);

    for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
} else {

    const app = express();

    app.get("/", (req, res) => {
      return res.json({ message: `Hello World ${process.pid}` });
    });

    app.listen(5000, () => {
      console.log(`Server is running on port 5000 and process id is ${process.pid}`);
    });
  
}

