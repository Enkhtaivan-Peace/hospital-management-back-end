#to start benchmark test

node benchmarks/benchmarkFileName.js 10000 10 // тухайн req - рүү 10000 connection үүсгэж, connection бүр 10 удаа хандана гэх утгатай

# github ci cd үүсгэх дараалал:

# Create a folder

$ mkdir actions-runner && cd actions-runner

# Download the latest runner package

$ curl -o actions-runner-linux-x64-2.321.0.tar.gz -L https://github.com/actions/runner/releases/download/v2.321.0/actions-runner-linux-x64-2.321.0.tar.gz

# Optional: Validate the hash

$ echo "ba46ba7ce3a4d7236b16fbe44419fb453bc08f866b24f04d549ec89f1722a29e actions-runner-linux-x64-2.321.0.tar.gz" | shasum -a 256 -c

# Extract the installer

$ tar xzf ./actions-runner-linux-x64-2.321.0.tar.gz

# Create the runner and start the configuration experience

$ ./config.sh --url https://github.com/Enkhtaivan-Peace/hospital-management-back-end --token AXMHM3UTW3NR4ZVLC5CMZKDHRSDSA

# Last step, run it!

$ ./run.sh

# Use this YAML in your workflow file for each job

runs-on: self-hosted
