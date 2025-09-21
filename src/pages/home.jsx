import "./1.css";
import Navbar from "../components/navbar.jsx" ;
import "./LoginPage.jsx";
import "./RegisterPage.jsx" ;
import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    const scrollAmountVW = 30;
    const buttons = document.querySelectorAll(".nav-btn");

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const wrapper = button.closest(".film-wrapper");
        const grid = wrapper.querySelector(".film-grid");
        const direction = button.classList.contains("next-btn") ? 1 : -1;
        const scrollDistance = (scrollAmountVW * window.innerWidth) / 100;

        grid.scrollBy({
          left: direction * scrollDistance,
          behavior: "smooth",
        });
      });
    });

    const profileIcon = document.getElementById("profileDropdown");
    const menu = document.getElementById("dropdownMenu");

    if (profileIcon && menu) {
      profileIcon.addEventListener("click", (e) => {
        e.stopPropagation();
        menu.classList.toggle("show");
      });

      document.addEventListener("click", () => {

        menu.classList.remove("show");
      });
    }
  }, []);

  return (
    <div>
      {/* Navbar */}
      <header className="navbar">
        <div className="navbar-left">
         <Navbar/>
        </div>

        <div className="profile-dropdown">
          <div className="profile-icon">👤</div>
          <div className="dropdown-menu">
            <a href="#">Profil</a>
            <a href="#">Pengaturan</a>
            <a href="#">Keluar</a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-overlay">
          <h1>Duty After School</h1>
          <p>
            Sebuah benda tak dikenal mengambil alih dunia. Dalam keputusasaan,
            Departemen Pertahanan mulai merekrut lebih banyak tentara, termasuk
            siswa sekolah menengah. Mereka pun segera menjadi pejuang garis
            depan dalam perang.
          </p>
        </div>
      </section>

      {/* Section 1 */}
      <section className="section">
        <h2>Melanjutkan Tonton Film</h2>
        <div className="film-wrapper">
          <button className="nav-btn prev-btn">&#8249;</button>
          <div className="film-grid">
            <div className="card small">
              <img src="/images/Movie1.png" alt="Movie 1" />
              <div className="title">Don't Look Up</div>
              <div className="rating">⭐ 4.5/5</div>
            </div>
            <div className="card small">
              <img src="/images/Movie2.png" alt="Movie 2" />
              <div className="title">The Batman</div>
              <div className="rating">⭐ 4.6/5</div>
            </div>
            <div className="card small">
              <div className="badge">Episode Baru</div>
              <img src="/images/Movie3.png" alt="Movie 3" />
              <div className="title">Blue Lock</div>
              <div className="rating">⭐ 4.4/5</div>
            </div>
            <div className="card small">
              <img src="/images/Movie4.png" alt="Movie 4" />
              <div className="title">A Man Called Otto</div>
              <div className="rating">⭐ 4.7/5</div>
            </div>
          </div>
          <button className="nav-btn next-btn">&#8250;</button>
        </div>
      </section>

      {/* Section 2 */}
      <section className="section">
        <h2>Top Rating Film dan Series Hari ini</h2>
        <div className="film-wrapper">
          <button className="nav-btn prev-btn">&#8249;</button>
          <div className="film-grid">
            <div className="card"><div className="badge">Episode Baru</div><img src="/images/Movie5.png" alt="Movie 5" /></div>
            <div className="card"><img src="/images/Movie6.png" alt="Movie 6" /></div>
            <div className="card"><img src="/images/Movie7.png" alt="Movie 7" /></div>
            <div className="card"><div className="badge red">Top 10</div><img src="/images/Movie8.png" alt="Movie 8" /></div>
            <div className="card"><div className="badge red">Top 10</div><img src="/images/Movie9.png" alt="Movie 9" /></div>
          </div>
          <button className="nav-btn next-btn">&#8250;</button>
        </div>
      </section>

      {/* Section 3 */}
      <section className="section">
        <h2>Film Trending</h2>
        <div className="film-wrapper">
          <button className="nav-btn prev-btn">&#8249;</button>
          <div className="film-grid">
            <div className="card"><img src="/images/Movie10.png" alt="Movie 10" /></div>
            <div className="card"><img src="/images/Movie37.png" alt="Movie 37" /></div>
            <div className="card"><img src="/images/Movie12.png" alt="Movie 12" /></div>
            <div className="card"><div className="badge red">Top 10</div><img src="/images/Movie13.png" alt="Movie 13" /></div>
            <div className="card"><div className="badge red">Top 10</div><img src="/images/Movie16.png" alt="Movie 16" /></div>
          </div>
          <button className="nav-btn next-btn">&#8250;</button>
        </div>
      </section>

      {/* Section 4 */}
      <section className="section">
        <h2>Rilis Baru</h2>
        <div className="film-wrapper">
          <button className="nav-btn prev-btn">&#8249;</button>
          <div className="film-grid">
            <div className="card"><img src="/images/Movie17.png" alt="Movie 17" /></div>
            <div className="card"><img src="/images/Movie19.png" alt="Movie 19" /></div>
            <div className="card"><div className="badge">Episode Baru</div><img src="/images/Movie20.png" alt="Movie 20" /></div>
            <div className="card"><div className="badge red">Top 10</div><img src="/images/Movie21.png" alt="Movie 21" /></div>
            <div className="card"><img src="/images/Movie24.png" alt="Movie 24" /></div>
          </div>
          <button className="nav-btn next-btn">&#8250;</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-logo">
            <img src="/images/logo.png" alt="Logo" />
            <p>@2023 Chill All Rights Reserved.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Genre</h4>
              <ul>
                <li>Aksi</li>
                <li>Anak-anak</li>
                <li>Anime</li>
                <li>Britania</li>
              </ul>
            </div>
            <div>
              <h4>&nbsp;</h4>
              <ul>
                <li>Drama</li>
                <li>Fantasi Ilmiah & Fantasi</li>
                <li>Kejahatan</li>
                <li>KDrama</li>
              </ul>
            </div>
            <div>
              <h4>&nbsp;</h4>
              <ul>
                <li>Komedi</li>
                <li>Petualangan</li>
                <li>Perang</li>
                <li>Romantis</li>
              </ul>
            </div>
            <div>
              <h4>Sains & Alam</h4>
              <ul><li>Thriller</li></ul>
              <h4>Bantuan</h4>
              <ul>
                <li>FAQ</li>
                <li>Kontak Kami</li>
                <li>Privasi</li>
                <li>Syarat & Ketentuan</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
