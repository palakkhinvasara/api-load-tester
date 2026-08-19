function validateOptions(options) {
    if(!options.url){
        throw new error("Missing url");
    }
    
    try {
        new Url(options.url);
    } catch{
        throw new error("Invalid URL: " + options.url);
    }
    const request = Number(options.request);
    if(!Number.isInteger(request) && request <0){
        throw new error ("INVALID REQUEST: " + options.request);
    }

    const vus = Number(options.vus);
    if(!Number.isInteger(vus)&&vus<0){
        throw new error("Invalid VUS: " + options.vus);
    }

    return {
        url: options.url,
        request: request,
        vus: vus
    }

    module.exports = {
        validateOptions 
    };

}