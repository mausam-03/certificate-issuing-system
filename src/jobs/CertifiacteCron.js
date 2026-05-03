import cron from "node-cron";
import * as courseAccessDao from "../dao/courseAccessDao.js";
import * as certService from "../services/certificateservice.js";

export const startCertificateCron = () => {

  //  Runs every 24 hours
  cron.schedule("0 0 * * *", async () => {
    console.log(" Running certificate recovery cron...");

    try {
      const pending = await courseAccessDao.findRecentCompletedWithoutCertificate();

      console.log(` Found ${pending.length} pending certificates`);

      for (const access of pending) {
        try {
          await certService.generateCertificate({
            userId: access.userId,
            courseId: access.courseId
          });

          console.log(`✅ Certificate generated for user ${access.userId}, course ${access.courseId}`);

        } catch (err) {
          console.error(`❌ Failed for user ${access.userId}`, err.message);
        }
      }

    } catch (err) {
      console.error("❌ Cron job failed:", err.message);
    }
  });

};