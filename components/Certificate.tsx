import { Download } from "lucide-react";
import { useApp } from "./context";
export function Certificate({ path }: { path: string }) {
  const { data, t, profile, person, notify, bn } = useApp();
  const lessons = data.lessons.filter((l) => l.path === path);
  const count = lessons.filter((l) => profile.learned.includes(l.id)).length;
  async function download() {
    try {
      const canvas = document.createElement("canvas");
      canvas.width = 1600;
      canvas.height = 1000;
      const c = canvas.getContext("2d")!;
      const shield = new Image();
      shield.src = "/cyberdetective.png";
      await Promise.all([shield.decode(), document.fonts.ready]);
      c.fillStyle = "#101018";
      c.fillRect(0, 0, 1600, 1000);
      c.strokeStyle = "#d5afc0";
      c.lineWidth = 3;
      c.strokeRect(38, 38, 1524, 924);
      c.drawImage(shield, 735, 90, 130, 130);
      c.textAlign = "center";
      function line(value: string, y: number, size: number, color = "#fff") {
        c.font =
          "600 " +
          size +
          'px "Manrope Variable","Noto Sans Bengali Variable",sans-serif';
        c.fillStyle = color;
        c.fillText(value, 800, y, 1390);
      }
      line("CyberDetective", 275, 40);
      line(
        t("Certificate of completion~পাঠক্রম সমাপ্তির সনদ"),
        410,
        74,
        "#ffcdda",
      );
      line(person?.name || t("Guest detective~অতিথি গোয়েন্দা"), 534, 54);
      line(
        t("Completed the learning path~যে পাঠক্রম সম্পন্ন করেছেন"),
        615,
        32,
        "#d3cbe4",
      );
      line(t(path), 710, 54);
      line(
        new Date().toLocaleDateString(bn ? "bn-BD" : "en-GB", {
          dateStyle: "long",
        }) +
          "   ·   " +
          count +
          " " +
          t("lessons~পাঠ"),
        820,
        30,
      );
      line(
        t(
          "Personal learning record · Not a professional credential~ব্যক্তিগত শেখার রেকর্ড · পেশাগত যোগ্যতার সনদ নয়",
        ),
        904,
        24,
        "#d3cbe4",
      );
      const a = document.createElement("a");
      a.href = canvas.toDataURL();
      a.download = "CyberDetective-" + lessons[0].id + ".png";
      a.click();
    } catch {
      notify("Could not download certificate~সনদ ডাউনলোড করা যায়নি");
    }
  }
  return count === lessons.length ? (
    <button className="btn mt-5" onClick={download}>
      <Download size={17} />
      {t("Download certificate~সনদ ডাউনলোড করুন")}
    </button>
  ) : (
    <small className="block mt-4">
      {t("Complete all lessons for a certificate~সব পাঠ শেষ করলে সনদ পাবেন")} ·{" "}
      {count}/{lessons.length}
    </small>
  );
}
