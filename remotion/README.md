# Vocab App Highlight Reel (Remotion)

Video caption/highlight overlay dựng bằng [Remotion](https://www.remotion.dev),
lấy nguyên văn kịch bản thoại quảng bá web app từ vựng và biến mỗi nhịp thoại
thành 1 cảnh caption động, nhấn mạnh đúng ý chính bằng hiệu ứng highlighter.
Xuất ra file **nền trong suốt (alpha)** để chèn lên trên video quay mặt /
screen-recording thật.

## Ý tưởng thiết kế

- **Tỉ lệ khung hình:** 1080×1920 (9:16), chuẩn Reels/TikTok/Shorts.
- **Cắt nhịp theo từng câu thoại:** kịch bản gốc bị cắt nhỏ thành 31 cảnh
  (`src/data.ts`), mỗi cảnh ứng với đúng 1 ý — tránh nhồi cả câu dài lên màn
  hình cùng lúc, giữ nhịp dựng nhanh, đúng phong cách video highlight ngắn.
- **Highlight ý chính:** trong mỗi cảnh, cụm từ mang ý chính được bọc trong
  một "pill" nền gradient xanh–tím (đồng bộ màu accent `#58a6ff` của app),
  chữ còn lại hiển thị dạng chữ trắng thường.
- **Chuyển động:**
  - Từng từ/cụm bật vào theo hiệu ứng so le (stagger), dùng `spring()` để có
    cảm giác nảy nhẹ tự nhiên thay vì fade phẳng.
  - Cụm highlight có thêm hiệu ứng "quét bút dạ quang" — thanh nền gradient
    quét từ trái sang phải ngay sau khi chữ bật vào, kèm glow toả sáng.
  - Chuyển cảnh giữa các câu dùng `@remotion/transitions` (crossfade), mượt,
    không giật.
  - Có dải chấm tiến trình (progress dots) ở dưới để người xem cảm nhận được
    đang ở đâu trong toàn bộ chuỗi 31 nhịp.
- **Nền trong suốt xuyên suốt:** toàn bộ composition không có background
  fill — chỉ chữ, pill và glow được vẽ, để khi xuất ra định dạng có kênh
  alpha, phần còn lại giữ nguyên trong suốt.

## Cấu trúc

```
src/
  data.ts        Kịch bản đã cắt nhịp (31 scene) + cụm từ cần highlight
  layout.ts       Hằng số thời gian, hàm tính font-size / duration / timeline
  HighlightVideo.tsx  Composition chính, ghép các scene bằng TransitionSeries
  components/
    LineScene.tsx     Layout 1 cảnh: chữ + progress dots
    Word.tsx          Từ thường, animation bật vào so le
    HighlightPill.tsx Cụm highlight: pill gradient + hiệu ứng quét
  Root.tsx / index.ts Đăng ký composition "HighlightVideo"
```

Muốn đổi nội dung/câu chữ hoặc cụm từ highlight: sửa `src/data.ts`.
Muốn đổi tốc độ đọc, độ trễ giữa các từ, độ dài giữ hình: sửa hằng số trong
`src/layout.ts` (`STAGGER_FRAMES`, `WORDS_PER_SECOND`, `TRANSITION_FRAMES`...).

## Cài đặt & xem trước

```bash
npm install
npm start          # mở Remotion Studio, xem trực tiếp trong trình duyệt
```

## Xuất video nền trong suốt

Có 2 lựa chọn định dạng nền trong suốt:

```bash
# WebM (VP8 + alpha yuva420p) — nhẹ, phổ biến, dùng tốt trong web/CSS,
# CapCut, Premiere (cần import đúng codec support)
npm run build:webm      # -> out/highlight-transparent.webm

# ProRes 4444 (.mov) — chất lượng cao, alpha mượt, chuẩn dựng phim
# (Premiere / Final Cut / After Effects import trực tiếp, không cần convert)
npm run build            # -> out/highlight-transparent.mov
```

Video xuất ra dài khoảng 98 giây (2940 frame @ 30fps) — đúng bằng thời lượng
đọc hết kịch bản gốc ở tốc độ tự nhiên. Overlay file này lên trên video quay
thật (mặt hoặc màn hình) là xong.
