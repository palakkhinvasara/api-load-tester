#!/usr/bin/env node

const {command} = require('commander');
const {
    validateOptions
} = require('./validator');

const {
    generateK6Script
} = require('./generator');
const {
    runK6
} = require('./runner');

const program = new command();
program.name("api-load-test").description("Load test any HTTP API")
    .version("1.0.0");

program
    .requiredOption(
        "-u, --url <url>",
        "API URL"
    )
    .option(
        "-r, --requests <number>",
        "Number of requests",
        "1000"
    )
    .option(
        "--vus <number>",
        "Virtual users",
        "10"
    )
    .action(async (options) => {

        try {

            const config = validateOptions(options);

            console.log("");
            console.log("================================");
            console.log("       API LOAD TESTER");
            console.log("================================");

            console.log(`URL      : ${config.url}`);
            console.log(`Requests : ${config.requests}`);
            console.log(`VUs      : ${config.vus}`);

            console.log("");

            const script =
                generateK6Script(config);

            await runK6(script);

        } catch (error) {

            console.error(
                `ERROR: ${error.message}`
            );

            process.exitCode = 1;
        }
    });

program.parseAsync(process.argv);
