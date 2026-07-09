export type Segment = {
  text: string;
  highlight?: boolean;
};

export type LineData = {
  id: string;
  segments: Segment[];
};

const scene = (before: string, hl: string, after: string, id: string): LineData => {
  const segments: Segment[] = [];
  if (before) segments.push({ text: before });
  segments.push({ text: hl, highlight: true });
  if (after) segments.push({ text: after });
  return { id, segments };
};

// Kịch bản gốc được cắt thành từng nhịp ngắn (1 ý chính / cảnh) để giữ nhịp
// dựng nhanh, đúng phong cách video highlight ngắn. "highlight: true" là cụm
// từ mang ý chính của nhịp thoại đó, được nhấn bằng hiệu ứng highlighter.
export const LINES: LineData[] = [
  scene("", "Dừng lại, dừng lại ngay!", "", "l01"),
  scene("Các vợ đang", "loay hoay", "với đống từ vựng hôm trước mới ghi,", "l02"),
  scene("mà hôm nay đã", "lẫn lộn", "hết rồi phải không?", "l03"),
  scene("Đó không chỉ là", "nỗi khổ riêng", "của các vợ đâu,", "l04"),
  scene("", "anh cũng đã từng như thế.", "", "l05"),
  scene("Cho nên anh đã", "tạo luôn", "1 chiếc", "l06"),
  scene("", "web app lưu trữ và phân loại từ vựng", "", "l07"),
  scene("", "cực kỳ chi tiết", "rồi đây!", "l08"),
  scene("Có", "rất nhiều chế độ xem", "", "l09"),
  scene("cho các vợ xem", "theo ý muốn.", "", "l10"),
  scene("Đặc biệt hơn, anh còn", "code thêm", "", "l11"),
  scene("cả phần", "in từ vựng để luyện viết.", "", "l12"),
  scene("Chỉ cần", "chọn tiêu chí và nhấn in", "là xong.", "l13"),
  scene("Chưa hết, anh còn tích hợp cả", "AI", "", "l14"),
  scene("", "tìm kiếm từ vựng", "cho các vợ.", "l15"),
  scene("Cho dù từ vựng", "từ thời đồ đá", "", "l16"),
  scene("cũng", "lôi nghĩa lên", "bằng sạch.", "l17"),
  scene("1 từ mang bao nhiêu", "từ loại,", "", "l18"),
  scene("", "liệt kê ra hết.", "", "l19"),
  scene("Còn có cả so sánh", "từ ghép, từ gần nghĩa,", "", "l20"),
  scene("", "đồng nghĩa, trái nghĩa.", "", "l21"),
  scene("Thêm cả chức năng", "chat nhanh", "", "l22"),
  scene("cho các vợ", "chậm hiểu", "nữa.", "l23"),
  scene("Còn nhiều", "chức năng ôn tập", "", "l24"),
  scene("mà anh", "chưa nói hết được.", "", "l25"),
  scene("Các vợ", "theo dõi anh", "", "l26"),
  scene("rồi anh", "kể tiếp", "nhé.", "l27"),
  scene("Liên kết anh để ở", "trang cá nhân", "đó.", "l28"),
  scene("Trải nghiệm tốt thì", "ủng hộ anh", "", "l29"),
  scene("", "1 cốc cà phê", "qua gói hội viên nhé!", "l30"),
  scene("Chúc các vợ", "học tốt!", "", "l31"),
];
