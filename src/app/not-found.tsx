import Link from "next/link";

export default function NotFound() {
  return <div className="empty"><h1>ไม่พบหน้านี้</h1><p>ลิงก์อาจพิมพ์ผิดหรือถูกลบไปแล้ว</p><Link className="button primary" href="/">กลับหน้าแรก</Link></div>;
}
