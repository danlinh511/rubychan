export default function Nutrition() {
  const tips = [
    {
      title: "Loại Thức Ăn",
      items: ["Thức ăn khô (hạt)", "Thức ăn ướt (pâté)", "Thức ăn tươi sống"],
    },
    {
      title: "Lượng Ăn Hàng Ngày",
      items: ["Mèo con: 3-4 bữa/ngày", "Mèo trưởng thành: 2 bữa/ngày", "Mèo già: 2-3 bữa/ngày"],
    },
    {
      title: "Nước Uống",
      items: ["Nước sạch mỗi ngày", "Thay nước thường xuyên", "Cân nhắc máy lọc nước"],
    },
    {
      title: "Thực Phẩm Cần Tránh",
      items: ["Chocolate", "Hành tây & tỏi", "Cá hồi sống", "Sữa bò"],
    },
  ]

  return (
    <section id="nutrition" className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">Dinh Dưỡng & Chế Độ Ăn</h2>
        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Đảm bảo mèo của bạn nhận được dinh dưỡng đầy đủ và cân bằng
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {tips.map((tip, index) => (
            <div key={index} className="bg-card rounded-xl p-6 border border-secondary/20">
              <h3 className="text-lg font-semibold text-primary mb-4">{tip.title}</h3>
              <ul className="space-y-2">
                {tip.items.map((item, i) => (
                  <li key={i} className="flex items-start gap-2 text-muted-foreground">
                    <span className="text-primary mt-1">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
