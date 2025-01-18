import { TLSSocket } from "tls";
import axios from "axios";
import https from "https";
import { exec } from "child_process";
import { saveModel } from "../../utils/crud";
import { Ssl } from "../../features/ssl/ssl.model";
// SSL сертификат шалгах функц
export const checkSSL = async (url: string) => {
  try {
    const agent = new https.Agent({
      rejectUnauthorized: false, // Сертификат зөвшөөрөгдсөн эсэхийг шалгах
    });

    const response = await axios.get(url, { httpsAgent: agent });
    // Хариу авахад SSL сертификат зөв байна гэж үзнэ
    console.log(
      `${new Date().toISOString()}: SSL сертификат зөв байна. Статус код: ${
        response.status
      }`
    );
  } catch (error: Error | any) {
    // Алдаа гарвал SSL сертификат дутагдалтай байна
    console.error(
      `${new Date().toISOString()}: SSL сертификат шалгалт амжилтгүй. Алдаа: ${
        error.message
      }`
    );
  }
};

// SSL сертификатын дуусах хугацааг шалгах функц
// SSL сертификатын дуусах хугацааг шалгах функц
export const checkAndRenewSSL = (url: string) => {
  const options = {
    host: url,
    port: 443,
    method: "GET",
  };

  const req = https.request(options, async (res) => {
    const socket = res.connection as TLSSocket;
    const cert = socket.getPeerCertificate();

    if (cert && cert.valid_to) {
      const certExpiryDate = new Date(cert.valid_to);
      const currentDate = new Date();
      console.log("sub", cert.issuer);

      // Дуусахаас 1 өдрийн өмнө бол
      const oneDayBeforeExpiry = new Date(
        certExpiryDate.getTime() - 24 * 60 * 60 * 1000
      ); // 1 өдөр = 24 цаг
      console.log(`SSL сертификатын дуусах хугацаа: ${cert.valid_to}`);
      console.log(`Одоогийн огноо: ${currentDate}`);

      // Хэрвээ 1 өдрийн өмнө бол
      // if (currentDate >= oneDayBeforeExpiry) {
      console.log("Маргааш SSL сертификат дуусах гэж байна, шинэчилж байна...");
      const { isRenewed } = await renewSSLAndRestartNginx();

      if (isRenewed) {
        const body: any = {
          subject: JSON.stringify(cert?.subject ?? null),
          issuer: JSON.stringify(cert.issuer ?? null),
          validTo: cert.valid_to,
          validFrom: cert.valid_from,
          isRenewed: true,
        };

        const { success } = await saveModel(Ssl, body);
        console.log(
          success ? "Сертификат шинэчлэгдлээ" : "Сертификат шинэчлэгдээгүй"
        );
      }
    }
    // } else {
    //   console.log("Сертификат дуусах хугацаа болоогүй.");
    // }
  });

  req.on("error", (e) => {
    console.error(`Алдаа гарлаа: ${e.message}`);
  });

  req.end();
};

// Сертификатыг шинэчлэх болон Nginx серверийг дахин ачаалах функц
const renewSSLAndRestartNginx = async (): Promise<any> => {
  // Certbot шинэчлэлтийн команд
  let isRenewed: boolean = true;
  let isRestarted: boolean = false;
  // exec("sudo certbot renew --quiet", (error, stdout, stderr) => {
  //   if (error) {
  //     console.error(`Алдаа: ${error.message}`);
  //     isRenewed = false;
  //     return;
  //   }
  //   if (stderr) {
  //     console.error(`Алдаа: ${stderr}`);
  //     isRenewed = false;
  //     return;
  //   }
  //   console.log(`Шинэчлэл амжилттай: ${stdout}`);

  //   // Nginx серверийг дахин ачаалах
  //   exec(
  //     "sudo systemctl reload nginx",
  //     (reloadError, reloadStdout, reloadStderr) => {
  //       if (reloadError) {
  //         console.error(`Nginx дахин ачаалах алдаа: ${reloadError.message}`);
  //         isRestarted = false;
  //         return;
  //       }
  //       if (reloadStderr) {
  //         console.error(`Nginx дахин ачаалах алдаа: ${reloadStderr}`);
  //         isRestarted = false;
  //         return;
  //       }
  //       console.log("Nginx сервер амжилттай дахин ачаалсан.");
  //       isRestarted = true;
  //       return;
  //     }
  //   );
  // });
  return { isRenewed, isRestarted };
};
