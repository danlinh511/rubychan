export default function Footer() {
  return (
    <footer className="bg-primary/10 border-t border-primary/20 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="font-semibold text-foreground mb-4">Về Chúng Tôi</h4>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Mèo Yêu là nơi cung cấp thông tin chăm sóc mèo toàn diện cho người mới bắt đầu.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Danh Mục</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a href="#care" className="hover:text-primary transition">
                  Chăm Sóc
                </a>
              </li>
              <li>
                <a href="#nutrition" className="hover:text-primary transition">
                  Dinh Dưỡng
                </a>
              </li>
              <li>
                <a href="#health" className="hover:text-primary transition">
                  Sức Khỏe
                </a>
              </li>
              <li>
                <a href="#behavior" className="hover:text-primary transition">
                  Hành Vi
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Liên Hệ</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>Email: info@meoyeu.com</li>
              <li>Điện thoại: 1900-xxxx</li>
              <li>Địa chỉ: Hà Nội, Việt Nam</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-foreground mb-4">Theo Dõi</h4>
            <div className="flex gap-4">
              <a href="#" className="text-primary hover:text-primary/80 transition">
                Facebook
              </a>
              <a href="#" className="text-primary hover:text-primary/80 transition">
                Instagram
              </a>
              <a href="#" className="text-primary hover:text-primary/80 transition">
                Twitter
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-primary/20 pt-8">
          <p className="text-center text-muted-foreground text-sm">
            © 2025 Mèo Yêu. Tất cả quyền được bảo lưu. | Thiết kế bởi v0
          </p>
        </div>
      </div>
    </footer>
  )
}
