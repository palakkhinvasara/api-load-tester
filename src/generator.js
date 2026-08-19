function generate (options) {
    return `
import http from "k6/http";
export const options ={
  vus : ${options.vus},  
  iterations : ${options.request}
};
export default function(){
http.get("${JSON.stringify(options.url)}");
}
`;
}
module.exports = {
    generate
};