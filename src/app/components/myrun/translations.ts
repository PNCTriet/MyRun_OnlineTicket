export type Language = "vi" | "en";

export const translations = {
  vi: {
    nav: {
      about: "Giới thiệu",
      distances: "Cự ly",
      gallery: "Thư viện",
      register: "Đăng ký"
    },
    hero: {
      location: "TP.HCM • 2026",
      title1: "MY",
      title2: "RUN",
      title3: "2026",
      subtitle: "Cảm nhận sự sống trong từng bước chạy. Tham gia trải nghiệm chạy bộ đỉnh cao.",
      registerButton: "Đăng ký ngay",
      watchVideo: "Xem video",
      stats: {
        runners: "Vận động viên",
        distances: "Cự ly",
        maxChallenge: "Thử thách tối đa"
      },
      scroll: "Cuộn"
    },
    about: {
      preTitle: "Về sự kiện",
      title: "Tại sao nên tham gia",
      titleHighlight: "MY RUN?",
      description: "MY RUN 2026 không chỉ là một cuộc đua—đó là lễ hội của sự chuyển động, quyết tâm và cộng đồng. Dù bạn là vận động viên marathon kỳ cựu hay mới bắt đầu, đây là thời điểm để tỏa sáng.",
      features: {
        speed: {
          title: "Tốc độ & Năng lượng",
          description: "Trải nghiệm cảm giác vượt qua giới hạn với từng bước chân"
        },
        community: {
          title: "Tinh thần cộng đồng",
          description: "Kết nối với hàng ngàn runner đam mê trên khắp thành phố"
        },
        award: {
          title: "Công nhận chính thức",
          description: "Nhận huy chương, giấy chứng nhận và tranh tài giải thưởng hấp dẫn"
        },
        health: {
          title: "Sức khỏe & Tinh thần",
          description: "Thúc đẩy thể dục và truyền cảm hứng phong trào sống khỏe"
        }
      },
      quote: "Mỗi bước chân chia sẻ là một chiến thắng nhân lên.",
      quoteAuthor: "MY RUN 2026"
    },
    race: {
      preTitle: "Hạng mục thi đấu",
      title: "Chọn",
      titleHighlight: "Cự ly",
      description: "Từ runner giải trí đến nhà vô địch marathon, chúng tôi có cự ly cho tất cả mọi người",
      distances: {
        "5k": {
          title: "Giải trí",
          description: "Hoàn hảo cho người mới bắt đầu và gia đình",
          features: ["Huy chương về đích", "Áo runner", "Trạm nước"]
        },
        "10k": {
          title: "Thử thách",
          description: "Dành cho runner casual có kinh nghiệm",
          features: ["Huy chương về đích", "Áo kỹ thuật", "Số BIB", "Chip đo thời gian"],
          popular: "Phổ biến nhất"
        },
        "21k": {
          title: "Bán Marathon",
          description: "Thử thách sức bền của bạn",
          features: ["Huy chương cao cấp", "Áo kỹ thuật", "Số BIB", "Chip đo thời gian", "Đồ ăn nhẹ"]
        },
        "42k": {
          title: "Marathon đầy đủ",
          description: "Thử thách tối đa cho runner ưu tú",
          features: ["Huy chương ưu tú", "Áo cao cấp", "Số BIB", "Chip đo thời gian", "Hỗ trợ đầy đủ", "Giấy chứng nhận"]
        }
      },
      startTime: "Xuất phát:",
      runners: "vận động viên",
      location: "Trung tâm TP.HCM",
      registerButton: "Đăng ký ngay",
      note: "* Giảm giá sớm có hiệu lực đến 31/3/2026. Số lượng giới hạn cho mỗi hạng mục."
    },
    gallery: {
      preTitle: "Khoảnh khắc",
      title: "Kỷ niệm",
      titleHighlight: "Được ghi lại",
      description: "Sống lại năng lượng, đam mê và chiến thắng từ các sự kiện MY RUN trước đây",
      viewMore: "Xem toàn bộ",
      stats: {
        photos: "Ảnh được chụp",
        runners: "Tổng vận động viên",
        years: "Năm tổ chức",
        rating: "Đánh giá trung bình"
      }
    },
    register: {
      preTitle: "Số lượng có hạn",
      title1: "Tại sao chờ đợi",
      title2: "Ngày mai?",
      subtitle: "Bắt đầu hành trình của bạn hôm nay. Tham gia cùng hàng ngàn runner trong cuộc đua sôi động nhất năm 2026.",
      eventDate: "Ngày diễn ra",
      date: "15 tháng 6, 2026",
      location: "Địa điểm",
      locationValue: "Trung tâm TP.HCM",
      expected: "Dự kiến",
      expectedValue: "5,000+ Runner",
      registerButton: "Đăng ký ngay",
      viewDetails: "Xem chi tiết",
      countdownTitle: "Đóng đăng ký trong",
      countdown: {
        days: "Ngày",
        hours: "Giờ",
        minutes: "Phút",
        seconds: "Giây"
      },
      trust: {
        secure: "Thanh toán bảo mật",
        instant: "Xác nhận ngay lập tức",
        support: "Hỗ trợ 24/7"
      }
    },
    footer: {
      tagline: "Cảm nhận sự sống trong từng bước chạy",
      description: "Tham gia trải nghiệm chạy bộ đỉnh cao tại TP.HCM. Dù bạn chạy 5K hay chinh phục marathon đầy đủ, MY RUN tập hợp cộng đồng trong lễ hội thể thao, quyết tâm và thành tựu.",
      event: {
        title: "Sự kiện",
        about: "Về MY RUN",
        categories: "Hạng mục",
        registration: "Đăng ký",
        route: "Bản đồ lộ trình"
      },
      info: {
        title: "Thông tin",
        faq: "Câu hỏi thường gặp",
        terms: "Điều khoản & Điều kiện",
        privacy: "Chính sách bảo mật",
        refund: "Chính sách hoàn tiền"
      },
      support: {
        title: "Hỗ trợ",
        contact: "Liên hệ",
        help: "Trung tâm trợ giúp",
        training: "Mẹo luyện tập",
        sponsors: "Nhà tài trợ"
      },
      newsletter: {
        title: "Cập nhật thông tin",
        description: "Nhận tin tức mới nhất, mẹo luyện tập và ưu đãi độc quyền",
        placeholder: "Nhập email của bạn",
        subscribe: "Đăng ký"
      },
      copyright: "© 2026 MY RUN. Bản quyền thuộc về.",
      poweredBy: "Được phát triển bởi"
    }
  },
  en: {
    nav: {
      about: "About",
      distances: "Distances",
      gallery: "Gallery",
      register: "Register"
    },
    hero: {
      location: "TP.HCM • 2026",
      title1: "MY",
      title2: "RUN",
      title3: "2026",
      subtitle: "Feel alive in every step. Join the ultimate running experience.",
      registerButton: "Register Now",
      watchVideo: "Watch Video",
      stats: {
        runners: "Runners",
        distances: "Distances",
        maxChallenge: "Max Challenge"
      },
      scroll: "Scroll"
    },
    about: {
      preTitle: "About Event",
      title: "Why You Should Join",
      titleHighlight: "MY RUN?",
      description: "MY RUN 2026 is more than just a race—it's a celebration of movement, determination, and community. Whether you're a seasoned marathoner or taking your first steps, this is your moment to shine.",
      features: {
        speed: {
          title: "Speed & Energy",
          description: "Experience the thrill of pushing your limits with every stride"
        },
        community: {
          title: "Community Spirit",
          description: "Connect with thousands of passionate runners across the city"
        },
        award: {
          title: "Official Recognition",
          description: "Earn medals, certificates and compete for amazing prizes"
        },
        health: {
          title: "Health & Wellness",
          description: "Promote fitness and inspire a healthy lifestyle movement"
        }
      },
      quote: "Every step shared is a victory multiplied.",
      quoteAuthor: "MY RUN 2026"
    },
    race: {
      preTitle: "Race Categories",
      title: "Choose Your",
      titleHighlight: "Distance",
      description: "From fun runners to marathon champions, we have a distance for everyone",
      distances: {
        "5k": {
          title: "Fun Run",
          description: "Perfect for beginners and families",
          features: ["Finisher Medal", "Running Tee", "Hydration Stations"]
        },
        "10k": {
          title: "Challenge Run",
          description: "For experienced casual runners",
          features: ["Finisher Medal", "Technical Tee", "Race Bib", "Timing Chip"],
          popular: "Most Popular"
        },
        "21k": {
          title: "Half Marathon",
          description: "Test your endurance",
          features: ["Premium Medal", "Technical Tee", "Race Bib", "Timing Chip", "Refreshments"]
        },
        "42k": {
          title: "Full Marathon",
          description: "Ultimate challenge for elite runners",
          features: ["Elite Medal", "Premium Tee", "Race Bib", "Timing Chip", "Full Support", "Finisher Certificate"]
        }
      },
      startTime: "Start:",
      runners: "runners",
      location: "TP.HCM Center",
      registerButton: "Register Now",
      note: "* Early bird discount available until March 31, 2026. Limited slots per category."
    },
    gallery: {
      preTitle: "Moments",
      title: "Captured",
      titleHighlight: "Memories",
      description: "Relive the energy, passion, and triumph from previous MY RUN events",
      viewMore: "View Full Gallery",
      stats: {
        photos: "Photos Captured",
        runners: "Total Runners",
        years: "Years Running",
        rating: "Average Rating"
      }
    },
    register: {
      preTitle: "Limited Slots Available",
      title1: "Why Wait For",
      title2: "Tomorrow?",
      subtitle: "Start your journey today. Join thousands of runners in the most electrifying race of 2026.",
      eventDate: "Event Date",
      date: "June 15, 2026",
      location: "Location",
      locationValue: "TP.HCM Center",
      expected: "Expected",
      expectedValue: "5,000+ Runners",
      registerButton: "Register Now",
      viewDetails: "View Details",
      countdownTitle: "Registration Closes In",
      countdown: {
        days: "Days",
        hours: "Hours",
        minutes: "Minutes",
        seconds: "Seconds"
      },
      trust: {
        secure: "Secure Payment",
        instant: "Instant Confirmation",
        support: "24/7 Support"
      }
    },
    footer: {
      tagline: "Feel alive in every step",
      description: "Join the ultimate running experience in TP.HCM. Whether you're running 5K or conquering a full marathon, MY RUN brings together the community in celebration of fitness, determination, and achievement.",
      event: {
        title: "Event",
        about: "About MY RUN",
        categories: "Race Categories",
        registration: "Registration",
        route: "Route Map"
      },
      info: {
        title: "Information",
        faq: "FAQ",
        terms: "Terms & Conditions",
        privacy: "Privacy Policy",
        refund: "Refund Policy"
      },
      support: {
        title: "Support",
        contact: "Contact Us",
        help: "Help Center",
        training: "Training Tips",
        sponsors: "Sponsors"
      },
      newsletter: {
        title: "Stay Updated",
        description: "Get the latest news, training tips, and exclusive offers",
        placeholder: "Enter your email",
        subscribe: "Subscribe"
      },
      copyright: "© 2026 MY RUN. All rights reserved.",
      poweredBy: "Powered by"
    }
  }
};

