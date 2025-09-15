import { useEffect, useState } from "react";
import "../../assets/css/Contact.css";

const Contact = () => {
  const [now, setNow] = useState(new Date());
  const [location, setLocation] = useState({
    loading: true,
    coords: null,
    error: null
  });

  // Cập nhật đồng hồ thời gian thực
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Xác định vị trí địa lý
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            loading: false,
            coords: {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              accuracy: Math.round(position.coords.accuracy),
              timestamp: new Date(position.timestamp)
            },
            error: null
          });
        },
        (error) => {
          let message = '';
          switch(error.code) {
            case error.PERMISSION_DENIED:
              message = "Bạn đã từ chối chia sẻ vị trí. Vui lòng cho phép truy cập vị trí trong cài đặt trình duyệt.";
              break;
            case error.POSITION_UNAVAILABLE:
              message = "Không thể xác định vị trí. Vui lòng kiểm tra kết nối mạng.";
              break;
            case error.TIMEOUT:
              message = "Hết thời gian chờ. Vui lòng thử lại.";
              break;
            default:
              message = "Không thể xác định vị trí: " + error.message;
              break;
          }
          setLocation({
            loading: false,
            coords: null,
            error: message
          });
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000 // 5 phút
        }
      );
    } else {
      setLocation({
        loading: false,
        coords: null,
        error: "Trình duyệt không hỗ trợ định vị"
      });
    }
  }, []);

  // Format thời gian theo múi giờ Việt Nam
  const formatDateTime = (date) => {
    const options = {
      timeZone: 'Asia/Ho_Chi_Minh',
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    };
    return date.toLocaleString('vi-VN', options);
  };

  return (
    <div className="contact-container">
      <h1 className="contact-title">PetCare - Liên hệ</h1>

      {/* Grid layout cho desktop */}
      <div className="grid-layout">
        {/* Thông tin liên hệ chính */}
        <section className="contact-card">
          <h2 className="contact-subtitle">Thông tin liên hệ chính</h2>
          <ul className="contact-list">
            <li>
              <strong>Địa chỉ:</strong> 123 Nguyễn Văn Cừ, Quận 5, TP.HCM
            </li>
            <li>
              <strong>Điện thoại:</strong> <a href="tel:+84283901234">(028) 3901-2345</a>
            </li>
            <li>
              <strong>Email:</strong> <a href="mailto:info@petcare.vn">info@petcare.vn</a>
            </li>
            <li>
              <strong>Website:</strong> <a href="https://petcare.vn" target="_blank" rel="noopener noreferrer">www.petcare.vn</a>
            </li>
          </ul>
          <a 
            href="https://maps.google.com/?q=123+Nguyen+Van+Cu+Quan+5+HCMC" 
            className="map-link" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            📍 Xem trên bản đồ
          </a>
        </section>

        {/* Thời gian hiện tại */}
        <section className="contact-card">
          <h2 className="contact-subtitle">Thời gian hiện tại</h2>
          <div className="clock">
            {formatDateTime(now)}
          </div>
          <ul className="contact-list" style={{marginTop: '20px'}}>
            <li><strong>Thứ 2 - Thứ 6:</strong> 8:00 - 18:00</li>
            <li><strong>Thứ 7:</strong> 8:00 - 16:00</li>
            <li><strong>Chủ nhật:</strong> 9:00 - 15:00</li>
          </ul>
        </section>
      </div>

      {/* Đội ngũ PetCare */}
      <section className="contact-card">
        <h2 className="contact-subtitle">Đội ngũ PetCare</h2>
        <div className="grid-layout">
          <div className="team-member">
            <div className="member-name">Dr. Nguyễn Văn A</div>
            <div className="member-role">Bác sĩ thú y trưởng</div>
            <div className="member-contact">
              📧 <a href="mailto:a.nguyen@petcare.com">a.nguyen@petcare.com</a><br />
              📱 <a href="tel:+84912345678">0912-345-678</a>
            </div>
          </div>

          <div className="team-member">
            <div className="member-name">Trần Thị B</div>
            <div className="member-role">Chuyên gia chăm sóc thú cưng</div>
            <div className="member-contact">
              📧 <a href="mailto:b.tran@petcare.com">b.tran@petcare.com</a><br />
              📱 <a href="tel:+84987654321">0987-654-321</a>
            </div>
          </div>

          <div className="team-member">
            <div className="member-name">Lê Văn C</div>
            <div className="member-role">Hỗ trợ khách hàng</div>
            <div className="member-contact">
              📧 <a href="mailto:c.le@petcare.com">c.le@petcare.com</a><br />
              📱 <a href="tel:+84903123456">0903-123-456</a>
            </div>
          </div>

          <div className="team-member">
            <div className="member-name">Phạm Thị D</div>
            <div className="member-role">Quản lý marketing</div>
            <div className="member-contact">
              📧 <a href="mailto:d.pham@petcare.com">d.pham@petcare.com</a><br />
              📱 <a href="tel:+84904444444">0904-444-444</a>
            </div>
          </div>
        </div>
      </section>

      {/* Vị trí địa lý */}
      <section className="contact-card">
        <h2 className="contact-subtitle">Vị trí của bạn</h2>
        {location.loading && (
          <div className="loading">Đang xác định vị trí...</div>
        )}
        
        {location.error && (
          <div className="error">{location.error}</div>
        )}
        
        {location.coords && (
          <div className="location-info">
            <div><strong>Tọa độ:</strong> {location.coords.latitude.toFixed(6)}, {location.coords.longitude.toFixed(6)}</div>
            <div><strong>Độ chính xác:</strong> ±{location.coords.accuracy} mét</div>
            <div><strong>Thời gian cập nhật:</strong> {location.coords.timestamp.toLocaleString('vi-VN')}</div>
            <a 
              href={`https://maps.google.com/?q=${location.coords.latitude},${location.coords.longitude}`}
              className="map-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 Xem vị trí trên Google Maps
            </a>
          </div>
        )}
      </section>

      {/* Liên hệ khẩn cấp */}
      <section className="contact-card">
        <h2 className="contact-subtitle">Liên hệ khẩn cấp 24/7</h2>
        <ul className="contact-list">
          <li>
            <strong>Hotline 24/7:</strong> <a href="tel:+84909999999">0909-999-999</a>
          </li>
          <li>
            <strong>Zalo:</strong> 0909-999-999
          </li>
          <li>
            <strong>Facebook:</strong> <a href="https://fb.com/petcare.vn" target="_blank" rel="noopener noreferrer">fb.com/petcare.vn</a>
          </li>
          <li>
            <strong>Email khẩn cấp:</strong> <a href="mailto:emergency@petcare.vn">emergency@petcare.vn</a>
          </li>
        </ul>
      </section>
    </div>
  );
};

export default Contact;