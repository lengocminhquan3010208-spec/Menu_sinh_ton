(function () {
  var ITEMS = [
    {
      mon: 'Bún Bò Huế O Phượng',
      quan: 'Quán Bún Bò O Phượng',
      gia: '30.000đ',
      sao: '4.7 ★',
      diachi: '24 Nguyễn Khuyến, P. Phú Nhuận, TP. Huế',
      gio: '6:00 – 21:00',
      anh: 'images/dish_bun_bo_hue.jpg',
      mota: 'Nước dùng ninh xương bò đậm đà hương sả và mắm ruốc Huế chính gốc. Tô bún 30k đầy đặn bắp bò, gân mềm, chả cua và rau sống tươi xanh.'
    },
    {
      mon: 'Bún Bò Giò Chả Mệ Kéo',
      quan: 'Quán Bún Bò Mệ Kéo',
      gia: '30.000đ',
      sao: '4.7 ★',
      diachi: '20 Bạch Đằng, P. Phú Cát, TP. Huế',
      gio: '6:00 – 10:00',
      anh: 'images/dish_bun_bo_hue.jpg',
      mota: 'Gánh bún bò gia truyền lâu đời chân cầu Gia Hội, nổi tiếng với thịt ba chỉ rim, chả cua, tiết heo và vị mắm ruốc đậm đà.'
    },
    {
      mon: 'Bún Bò Huế Bà Tuyết',
      quan: 'Bún Bò Bà Tuyết',
      gia: '30.000đ',
      sao: '4.7 ★',
      diachi: '47 Nguyễn Công Trứ, P. Phú Hội, TP. Huế',
      gio: '6:00 – 21:00',
      anh: 'images/dish_bun_bo_hue.jpg',
      mota: 'Tô bún bò nóng hổi đầy ắp tái nạm, gân giòn và chả cua thơm béo ngay trung tâm Phú Hội, phục vụ nhanh gọn.'
    },
    {
      mon: 'Bún Bò O Cương Chú Điệp',
      quan: 'Bún Bò O Cương Chú Điệp',
      gia: '30.000đ',
      sao: '4.8 ★',
      diachi: '6 Trần Thúc Nhẫn, P. Vĩnh Ninh, TP. Huế',
      gio: '6:30 – 11:30',
      anh: 'images/detail_bun_bo_hue_v2.jpg',
      mota: 'Quán bún bò sáng quen thuộc của sinh viên Y Dược và Khoa học với nước dùng trong ngọt thanh, giò heo ninh mềm.'
    },
    {
      mon: 'Bún Bò Hẻm 19 Lý Thường Kiệt',
      quan: 'Bún Bò Hẻm 19 Lý Thường Kiệt',
      gia: '25.000đ',
      sao: '4.6 ★',
      diachi: '19 Lý Thường Kiệt, P. Phú Nhuận, TP. Huế',
      gio: '6:00 – 20:00',
      anh: 'images/dish_bun_bo_hue.jpg',
      mota: 'Quán bún bò bình dân trong hẻm nhỏ giá mềm 25k nhưng tô đầy đặn, hợp túi tiền sinh viên đi học cả ngày.'
    },
    {
      mon: 'Bún Bò Bà Nga',
      quan: 'Bún Bò Bà Nga',
      gia: '30.000đ',
      sao: '4.7 ★',
      diachi: '62 Nguyễn Chí Diễu, P. Phú Hậu, TP. Huế',
      gio: '17:00 – 23:30',
      anh: 'images/dish_bun_bo_hue.jpg',
      mota: 'Quán bún bò đêm nổi tiếng trong Thành Nội, nước dùng thanh ngọt mùi sả, đầy đặn gân bò, chả cua và tiết heo.'
    },
    {
      mon: 'Cơm Hến Đập Đá',
      quan: 'Cơm Hến Bà Hoa',
      gia: '15.000đ',
      sao: '4.8 ★',
      diachi: '11A Trương Định, P. Vĩnh Ninh, TP. Huế',
      gio: '6:30 – 20:30',
      anh: 'images/dish_com_hen.jpg',
      mota: 'Cơm hến chuẩn vị Huế với hến xào đậm đà, tóp mỡ giòn rụm, đậu phộng rang, dọc mùng và chén nước hến nóng.'
    },
    {
      mon: 'Cơm Hến Cổng KTX Cô Tám',
      quan: 'Cơm Hến Đập Đá Cô Tám',
      gia: '18.000đ',
      sao: '4.8 ★',
      diachi: '28 Đống Đa, P. Phú Nhuận, TP. Huế',
      gio: '6:00 – 20:00',
      anh: 'images/dish_com_hen.jpg',
      mota: 'Quán cơm hến, bún hến giá sinh viên ngay khu Đống Đa, đầy đặn topping và rau sống ăn kèm.'
    },
    {
      mon: 'Cơm Hến Hoa Đông',
      quan: 'Cơm Hến Hoa Đông',
      gia: '18.000đ',
      sao: '4.8 ★',
      diachi: '64 Kiệt 7 Ưng Bình, P. Vỹ Dạ, TP. Huế',
      gio: '7:00 – 20:00',
      anh: 'images/dish_com_hen.jpg',
      mota: 'Quán cơm hến gia truyền ngay tại Cồn Hến với hến xào ngọt thịt, tóp mỡ giòn, ruốc Huế cay nồng và nước hến nóng.'
    },
    {
      mon: 'Bánh Bèo Chén Bà Đỏ',
      quan: 'Quán Bánh Bà Đỏ',
      gia: '20.000đ',
      sao: '4.6 ★',
      diachi: '8 Nguyễn Bỉnh Khiêm, P. Phú Cát, TP. Huế',
      gio: '13:30 – 21:00',
      anh: 'images/dish_banh_beo.jpg',
      mota: 'Khay bánh bèo chén nóng hổi rắc tôm cháy vàng ươm và da heo chiên giòn, chan nước mắm ngọt chuẩn vị Huế.'
    },
    {
      mon: 'Bánh Nậm Gói Lá Chuối',
      quan: 'Quán O Chi Lá Chuối',
      gia: '20.000đ',
      sao: '4.6 ★',
      diachi: '52 Lê Viết Lượng, P. Xuân Phú, TP. Huế',
      gio: '10:00 – 20:30',
      anh: 'images/dish_banh_nam.jpg',
      mota: 'Bánh nậm bột gạo mịn thơm mùi lá chuối, nhân tôm thịt băm nhuyễn vừa ăn, phù hợp ăn xế hoặc ăn tối nhẹ.'
    },
    {
      mon: 'Bánh Bột Lọc Nhân Tôm',
      quan: 'Quán Bà Cư',
      gia: '25.000đ',
      sao: '4.8 ★',
      diachi: '23/177 Phan Đình Phùng, P. Thuận Hóa, TP. Huế',
      gio: '9:00 – 21:30',
      anh: 'images/dish_banh_loc.jpg',
      mota: 'Bánh bột lọc trong veo dai mềm bọc tôm rim mặn ngọt và thịt ba chỉ, chấm nước mắm ớt cay nồng.'
    },
    {
      mon: 'Bánh Canh Nam Phổ',
      quan: 'Bánh Canh Nam Phổ Thúy',
      gia: '25.000đ',
      sao: '4.5 ★',
      diachi: '16 Phạm Hồng Thái, P. Vĩnh Ninh, TP. Huế',
      gio: '14:30 – 21:00',
      anh: 'images/dish_banh_canh.jpg',
      mota: 'Bánh canh Nam Phổ sền sệt màu đỏ điều bắt mắt, đậm đà vị tôm cua và chả quết tay.'
    },
    {
      mon: 'Bánh Canh Bà Đợi',
      quan: 'Bánh Canh Bà Đợi',
      gia: '30.000đ',
      sao: '4.6 ★',
      diachi: '19 Đào Duy Anh, P. Phú Bình, TP. Huế',
      gio: '6:00 – 21:00',
      anh: 'images/dish_banh_canh.jpg',
      mota: 'Bánh canh bột gạo sợi mềm dai, nước dùng tôm cua ngọt thanh cùng chả cá và trứng cút.'
    },
    {
      mon: 'Bánh Ướt Huyền Anh',
      quan: 'Bánh Ướt Huyền Anh',
      gia: '30.000đ',
      sao: '4.8 ★',
      diachi: '50 Kim Long, P. Kim Long, TP. Huế',
      gio: '8:00 – 21:00',
      anh: 'images/dish_banh_nam.jpg',
      mota: 'Bánh ướt mỏng mịn cuốn thịt nướng thơm lừng, rau sống tươi và nước chấm đậu phộng béo ngậy trứ danh vùng Kim Long.'
    },
    {
      mon: 'Bánh Khoái Lạc Thiện',
      quan: 'Bánh Khoái Lạc Thiện',
      gia: '40.000đ',
      sao: '4.6 ★',
      diachi: '6 Đinh Tiên Hoàng, P. Phú Hòa, TP. Huế',
      gio: '10:00 – 21:00',
      anh: 'images/dish_banh_beo.jpg',
      mota: 'Bánh khoái vỏ giòn rụm nhân tôm thịt giá đỗ ăn kèm nước lèo gan đậu phộng đậm vị ngay sát cổng Thượng Tứ.'
    },
    {
      mon: 'Bánh Ép Gia Di',
      quan: 'Bánh Ép Gia Di',
      gia: '18.000đ',
      sao: '4.7 ★',
      diachi: '4 Phùng Chí Kiên, P. Vỹ Dạ, TP. Huế',
      gio: '14:00 – 22:00',
      anh: 'images/dish_banh_loc.jpg',
      mota: 'Bánh ép bột lọc dẻo dai nướng bếp than kẹp trứng, pate, thịt bò khô chấm mắm nêm chua ngọt cực hợp ăn vặt.'
    },
    {
      mon: 'Bún Mắm Nêm Mệ Thẻo',
      quan: 'Bún Mắm Nêm Mệ Thẻo',
      gia: '20.000đ',
      sao: '4.7 ★',
      diachi: '64/3 Bà Triệu, P. Phú Hội, TP. Huế',
      gio: '11:00 – 21:00',
      anh: 'images/dish_com_hen.jpg',
      mota: 'Tô bún mắm nêm thơm lừng pha vừa miệng ăn cùng thịt luộc, nem chua, chả bò và rau sống giòn tươi giá sinh viên.'
    },
    {
      mon: 'Bánh Mì Trường Tiền',
      quan: 'Bánh Mì O Thúy',
      gia: '15.000đ',
      sao: '4.7 ★',
      diachi: '58 Trần Hưng Đạo, P. Phú Hòa, TP. Huế',
      gio: '5:30 – 23:00',
      anh: 'images/dish_banh_mi.jpg',
      mota: 'Ổ bánh mì nóng giòn kẹp pate gan, thịt nguội, chả lụa và dưa chua ăn khuya hay ăn sáng đều tiện.'
    },
    {
      mon: 'Bánh Mì Pate Trường Bia',
      quan: 'Bánh Mì Pate Trường Bia',
      gia: '15.000đ',
      sao: '4.6 ★',
      diachi: '15 Đặng Văn Ngữ, P. An Đông, TP. Huế',
      gio: '5:30 – 22:00',
      anh: 'images/dish_banh_mi.jpg',
      mota: 'Bánh mì pate trứng nóng hổi giá sinh viên ngay khu Trường Bia, mở cửa từ sáng sớm tới khuya.'
    },
    {
      mon: 'Chè Hẻm Hùng Vương',
      quan: 'Chè Hẻm Hùng Vương',
      gia: '18.000đ',
      sao: '4.8 ★',
      diachi: '1 Kiệt 29 Hùng Vương, P. Phú Hội, TP. Huế',
      gio: '10:00 – 22:30',
      anh: 'images/dish_che_hue.jpg',
      mota: 'Quán chè lâu đời trong kiệt nhỏ Hùng Vương, nổi tiếng với chè thập cẩm, chè bột lọc heo quay và chè bắp Cồn Hến.'
    },
    {
      mon: 'Chè Ngọc Hiền',
      quan: 'Chè Ngọc Hiền',
      gia: '18.000đ',
      sao: '4.6 ★',
      diachi: '67 Trần Hưng Đạo, P. Phú Hòa, TP. Huế',
      gio: '16:00 – 22:30',
      anh: 'images/dish_che_hue.jpg',
      mota: 'Quán chè 20 món bình dân gần cầu Trường Tiền nổi bật với chè đậu ván, chè hạt sen, chè khoai tía thanh mát.'
    },
    {
      mon: 'Chè Bột Lọc Heo Quay',
      quan: 'Chè Mợ Tôn Đích',
      gia: '20.000đ',
      sao: '4.7 ★',
      diachi: '20 Đinh Tiên Hoàng, P. Thuận Thành, TP. Huế',
      gio: '17:00 – 22:30',
      anh: 'images/dish_che_hue.jpg',
      mota: 'Quán chè đêm nổi tiếng trước công viên Thương Bạc với món chè bột lọc bọc thịt heo quay mặn ngọt độc đáo.'
    },
    {
      mon: 'Combo Bèo Nậm Lọc Hàng Me',
      quan: 'Quán Hàng Me',
      gia: '45.000đ',
      sao: '4.6 ★',
      diachi: '14 Võ Thị Sáu, P. Phú Hội, TP. Huế',
      gio: '10:00 – 21:30',
      anh: 'images/dish_banh_beo.jpg',
      mota: 'Combo đầy đủ bánh bèo, bánh nậm, bánh bột lọc và chả tôm phục vụ nhanh ngay khu phố Tây.'
    },
    {
      mon: 'Mẹt Bánh Huế 3 Món',
      quan: 'Quán 109 Lê Huân',
      gia: '50.000đ',
      sao: '4.7 ★',
      diachi: '109 Lê Huân, P. Thuận Hòa, TP. Huế',
      gio: '11:00 – 21:00',
      anh: 'images/dish_banh_loc.jpg',
      mota: 'Mẹt bánh Huế tổng hợp gồm bánh bèo, bánh nậm, bánh bột lọc và bánh ram ít nóng hổi ngay cạnh Đại Nội.'
    }
  ];

  function normalizeText(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd');
  }

  function isMobilePage() {
    return window.location.pathname.indexOf('-mobile.html') !== -1 || window.innerWidth <= 768;
  }

  function buildDetailUrl(item) {
    var q = new URLSearchParams({
      mon: item.mon,
      quan: item.quan,
      gia: item.gia,
      sao: item.sao,
      diachi: item.diachi,
      gio: item.gio,
      anh: item.anh,
      mota: item.mota || ''
    });
    var page = isMobilePage() ? 'Chitiet-mobile.html' : 'Chitiet-desktop.html';
    return page + '?' + q.toString();
  }

  function initSearchSuggest() {
    var forms = document.querySelectorAll('header form[role="search"]');
    forms.forEach(function (form) {
      var input = form.querySelector('input[type="search"]');
      if (!input) return;

      form.classList.add('search-wrap');

      var dropdown = document.createElement('div');
      dropdown.className = 'search-dropdown';
      dropdown.setAttribute('role', 'listbox');
      dropdown.setAttribute('aria-label', 'Gợi ý món ăn và quán ăn tại Huế');
      form.appendChild(dropdown);

      function renderList(query) {
        var normQ = normalizeText(query.trim());
        var matches = ITEMS.filter(function (item) {
          if (!normQ) return true;
          var haystack = normalizeText(item.mon + ' ' + item.quan + ' ' + item.diachi + ' ' + item.gia + ' ' + (item.mota || ''));
          return haystack.indexOf(normQ) !== -1;
        }).slice(0, 8);

        dropdown.innerHTML = '';

        var header = document.createElement('div');
        header.className = 'search-dropdown-header';
        header.textContent = normQ
          ? 'Gợi ý cho "' + query.trim() + '" (' + matches.length + ')'
          : 'Gợi ý món ngon & quán ăn tại Huế (' + ITEMS.length + ' địa điểm)';
        dropdown.appendChild(header);

        if (matches.length === 0) {
          var empty = document.createElement('div');
          empty.className = 'search-suggest-empty';
          empty.textContent = 'Không tìm thấy món hoặc quán phù hợp.';
          dropdown.appendChild(empty);
        } else {
          matches.forEach(function (item) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'search-suggest-item';
            btn.setAttribute('role', 'option');

            var textWrap = document.createElement('div');
            textWrap.className = 'search-suggest-text';

            var title = document.createElement('span');
            title.className = 'search-suggest-title';
            title.textContent = item.mon;

            var desc = document.createElement('span');
            desc.className = 'search-suggest-desc';
            desc.textContent = item.quan + ' • ' + item.diachi;

            var meta = document.createElement('span');
            meta.className = 'search-suggest-meta';
            meta.textContent = item.gia + ' • ' + item.sao + ' • ' + item.gio;

            textWrap.appendChild(title);
            textWrap.appendChild(desc);
            textWrap.appendChild(meta);

            var img = document.createElement('img');
            img.className = 'search-suggest-thumb';
            img.src = item.anh;
            img.alt = item.mon;

            btn.appendChild(textWrap);
            btn.appendChild(img);

            btn.addEventListener('mousedown', function (e) {
              e.preventDefault();
              window.location.href = buildDetailUrl(item);
            });

            dropdown.appendChild(btn);
          });
        }

        dropdown.classList.add('is-open');
      }

      input.addEventListener('focus', function () {
        renderList(input.value);
      });

      input.addEventListener('input', function () {
        renderList(input.value);
      });

      input.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          dropdown.classList.remove('is-open');
        }
      });

      form.addEventListener('submit', function () {
        dropdown.classList.remove('is-open');
      });

      document.addEventListener('click', function (e) {
        if (!form.contains(e.target)) {
          dropdown.classList.remove('is-open');
        }
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSearchSuggest);
  } else {
    initSearchSuggest();
  }
})();
