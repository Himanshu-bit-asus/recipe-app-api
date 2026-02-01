import cron from 'cron'
import https from 'https'
const job=new cron.CronJob("*/14 * * * *",function(){
    https.get(
        process.env.API_URL,(res)=>{
            if(res.statusCode==200) console.log("Get request setn succusessfully")
            else console.log("Get request failed",res.statusCode)
        }
    ).on("error",(e)=>{
        console.log("Error while sendng the request",e)
    })
})
export default job;
// CRON OB EXPLANATION ;
// CRONS JOBS WANT TO SEND 1 GET REQUEST FRO EVERY 14 MIN SO THAT API NEVER GETS INACTIVE ON RENDER.COM 
// how to define the schedule
// you define a schedule using the cron a expresssion ,which consistss of 5 fields represantings
