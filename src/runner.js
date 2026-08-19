const { spawn } = require("child_process");
const fs = require("fs");
const os = require("os");
const path = require("path");

function runK6(script) {
    return new Promise((resolve, reject) => {

        const filePath = path.join(
            os.tmpdir(),
            `api-load-test-${Date.now()}.js`
        );

        fs.writeFileSync(filePath, script);

        console.log(`Running k6...`);
        console.log(`Script: ${filePath}`);
        console.log("");

        const process = spawn(
            "k6",
            ["run", filePath],
            {
                stdio: "inherit",
                shell: true
            }
        );

        process.on("error", (error) => {
            reject(error);
        });

        process.on("close", (code) => {

            try {
                fs.unlinkSync(filePath);
            } catch {}

            if (code === 0) {
                resolve();
            } else {
                reject(
                    new Error(`k6 exited with code ${code}`)
                );
            }
        });
    });
}

module.exports = {
    runK6
};