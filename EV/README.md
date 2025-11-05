# Mioto Clone - Ứng dụng thuê xe tự lái

Đây là một ứng dụng web clone của Mioto.vn được xây dựng bằng React, mô phỏng giao diện và chức năng tìm kiếm xe tự lái.

## Tính năng chính

- **Tìm kiếm xe**: Tìm kiếm xe theo địa điểm, ngày tháng và loại xe
- **Bộ lọc nâng cao**: Lọc theo giá, loại xe, hộp số, nhiên liệu, số chỗ ngồi và tính năng
- **Hiển thị danh sách xe**: Card hiển thị thông tin chi tiết về từng xe
- **Responsive design**: Tương thích với mọi thiết bị

## Cấu trúc dự án

```
src/
├── components/
│   ├── Header.jsx          # Header với logo và navigation
│   ├── Header.css
│   ├── SearchForm.jsx      # Form tìm kiếm xe
│   ├── SearchForm.css
│   ├── CarCard.jsx         # Card hiển thị thông tin xe
│   ├── CarCard.css
│   ├── CarList.jsx         # Danh sách xe
│   ├── CarList.css
│   ├── FilterSidebar.jsx   # Sidebar bộ lọc
│   └── FilterSidebar.css
├── App.jsx                 # Component chính
├── App.css                 # CSS chính
└── main.jsx               # Entry point
```

## Cài đặt và chạy

1. Cài đặt dependencies:
```bash
npm install
```

2. Chạy ứng dụng:
```bash
npm run dev
```

3. Mở trình duyệt và truy cập: `http://localhost:5173`

## Công nghệ sử dụng

- **React 19** - Framework JavaScript
- **Vite** - Build tool
- **CSS3** - Styling
- **Responsive Design** - Mobile-first approach

## Tính năng đã implement

✅ Header với logo và navigation  
✅ Form tìm kiếm với các trường: địa điểm, ngày nhận/trả xe, loại xe  
✅ Bộ lọc nâng cao: giá, loại xe, hộp số, nhiên liệu, số chỗ, tính năng  
✅ Card hiển thị xe với đầy đủ thông tin  
✅ Danh sách xe với sắp xếp  
✅ Responsive design cho mobile và desktop  
✅ Loading state và empty state  
✅ Mock data với 6 xe mẫu  

## Hướng dẫn sử dụng

1. **Tìm kiếm xe**: Nhập địa điểm, chọn ngày nhận/trả xe và loại xe, sau đó click "Tìm xe"
2. **Lọc kết quả**: Sử dụng sidebar bên trái để lọc theo các tiêu chí khác nhau
3. **Xem chi tiết**: Click vào card xe để xem thông tin chi tiết
4. **Đặt xe**: Click nút "Đặt xe" trên card xe mong muốn

## Ghi chú

- Dữ liệu hiện tại là mock data, trong ứng dụng thực tế sẽ kết nối với API
- Một số tính năng như đăng nhập/đăng ký chưa được implement đầy đủ
- Ảnh xe được lấy từ Unsplash

## Tác giả

Clone được tạo bởi AI Assistant để học tập và tham khảo.