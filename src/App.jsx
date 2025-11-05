import { useState, useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import axios from "axios";
import { Html5QrcodeScanner } from "html5-qrcode";
import { Toaster, toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  CheckCircle2,
  QrCode,
  UserPlus,
  Shield,
  Sparkles,
  Users,
  Calendar,
} from "lucide-react";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="landing-page" data-testid="landing-page">
      <div className="hero-section">
        <div className="hero-content">
          <div className="logo-badge" data-testid="tech-kriti-badge">
            <Sparkles className="sparkle-icon" size={20} />
            <span>Tech Kriti 2025</span>
          </div>

          <h1 className="hero-title" data-testid="hero-title">
            Welcome to the Future of
            <span className="gradient-text"> Event Registration</span>
          </h1>

          <p className="hero-subtitle" data-testid="hero-subtitle">
            Seamless check-in experience powered by QR technology. Register in
            seconds, verify instantly.
          </p>

          <div className="cta-buttons" data-testid="cta-buttons">
            <Button
              className="cta-primary"
              data-testid="register-now-btn"
              onClick={() => navigate("/register")}
            >
              <UserPlus size={20} />
              Register Now
            </Button>
            <Button
              className="cta-secondary"
              variant="outline"
              data-testid="host-login-btn"
              onClick={() => navigate("/host-login")}
            >
              <Shield size={20} />
              Host Login
            </Button>
          </div>
        </div>

        <div className="hero-visual" data-testid="hero-visual">
          <div className="floating-card card-1">
            <QrCode size={48} className="card-icon" />
            <h3>Instant QR</h3>
            <p>Get your unique QR code instantly</p>
          </div>
          <div className="floating-card card-2">
            <CheckCircle2 size={48} className="card-icon" />
            <h3>Quick Verify</h3>
            <p>Fast check-in at the venue</p>
          </div>
          <div className="floating-card card-3">
            <Users size={48} className="card-icon" />
            <h3>Track Attendance</h3>
            <p>Real-time participant tracking</p>
          </div>
        </div>
      </div>

      <div className="features-section" data-testid="features-section">
        <h2 className="features-title">Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-item">
            <div className="feature-icon">
              <Calendar size={32} />
            </div>
            <h3>Easy Registration</h3>
            <p>Simple form, instant confirmation</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <QrCode size={32} />
            </div>
            <h3>Secure QR Codes</h3>
            <p>Unique codes for each participant</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">
              <Shield size={32} />
            </div>
            <h3>Host Panel</h3>
            <p>Powerful verification tools</p>
          </div>
        </div>
      </div>
    </div>
  );
};

const RegistrationPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    college: "",
    year: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/register`, formData);
      toast.success("Registration successful!");
      navigate(`/ticket/${response.data.id}`);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="registration-page" data-testid="registration-page">
      <div className="form-container">
        <Card
          className="registration-card"
          data-testid="registration-form-card"
        >
          <CardHeader>
            <CardTitle data-testid="registration-title">
              Event Registration
            </CardTitle>
            <CardDescription data-testid="registration-subtitle">
              Fill in your details to get your QR code
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleSubmit}
              className="registration-form"
              data-testid="registration-form"
            >
              <div className="form-field">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  data-testid="input-name"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  data-testid="input-email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  data-testid="input-phone"
                  placeholder="+91 9876543210"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <Label htmlFor="college">College/Institution</Label>
                <Input
                  id="college"
                  data-testid="input-college"
                  placeholder="IIT Delhi"
                  value={formData.college}
                  onChange={(e) =>
                    setFormData({ ...formData, college: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <Label htmlFor="year">Year of Study</Label>
                <Input
                  id="year"
                  data-testid="input-year"
                  placeholder="2nd Year"
                  value={formData.year}
                  onChange={(e) =>
                    setFormData({ ...formData, year: e.target.value })
                  }
                  required
                />
              </div>

              <Button
                type="submit"
                className="submit-btn"
                data-testid="submit-registration-btn"
                disabled={loading}
              >
                {loading ? "Registering..." : "Register & Get QR Code"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const TicketPage = () => {
  const navigate = useNavigate();
  const participantId = window.location.pathname.split("/").pop();
  const [participant, setParticipant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchParticipant();
  }, []);

  const fetchParticipant = async () => {
    try {
      const response = await axios.get(`${API}/participant/${participantId}`);
      setParticipant(response.data);
    } catch (error) {
      toast.error("Failed to load ticket");
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="loading" data-testid="loading-ticket">
        Loading...
      </div>
    );
  if (!participant)
    return (
      <div className="error" data-testid="ticket-not-found">
        Ticket not found
      </div>
    );

  return (
    <div className="ticket-page" data-testid="ticket-page">
      <div className="ticket-container">
        <Card className="ticket-card" data-testid="ticket-card">
          <CardHeader>
            <div className="ticket-header">
              <CheckCircle2
                className="success-icon"
                size={48}
                data-testid="success-icon"
              />
              <CardTitle data-testid="ticket-title">
                Registration Successful!
              </CardTitle>
              <CardDescription data-testid="ticket-subtitle">
                Your QR code is ready. Show this at the venue.
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <div className="ticket-content">
              <div className="qr-section" data-testid="qr-section">
                <img
                  src={`${API}/qr/${participantId}`}
                  alt="QR Code"
                  className="qr-image"
                  data-testid="qr-code-image"
                />
              </div>

              <div
                className="participant-details"
                data-testid="participant-details"
              >
                <div className="detail-row">
                  <span className="label">Name:</span>
                  <span className="value" data-testid="participant-name">
                    {participant.name}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Email:</span>
                  <span className="value" data-testid="participant-email">
                    {participant.email}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Phone:</span>
                  <span className="value" data-testid="participant-phone">
                    {participant.phone}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">College:</span>
                  <span className="value" data-testid="participant-college">
                    {participant.college}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="label">Year:</span>
                  <span className="value" data-testid="participant-year">
                    {participant.year}
                  </span>
                </div>
              </div>

              <Button
                className="download-btn"
                data-testid="download-ticket-btn"
                onClick={() => window.print()}
              >
                Download Ticket
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const HostLoginPage = () => {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await axios.post(`${API}/host/login`, credentials);
      localStorage.setItem("hostToken", response.data.token);
      localStorage.setItem("hostName", response.data.name);
      toast.success("Login successful!");
      navigate("/host-panel");
    } catch (error) {
      toast.error("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="host-login-page" data-testid="host-login-page">
      <div className="login-container">
        <Card className="login-card" data-testid="host-login-card">
          <CardHeader>
            <div className="login-header">
              <Shield
                className="shield-icon"
                size={48}
                data-testid="shield-icon"
              />
              <CardTitle data-testid="host-login-title">
                Host Panel Login
              </CardTitle>
              <CardDescription data-testid="host-login-subtitle">
                Access the verification system
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <form
              onSubmit={handleLogin}
              className="login-form"
              data-testid="host-login-form"
            >
              <div className="form-field">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  data-testid="input-username"
                  placeholder="admin"
                  value={credentials.username}
                  onChange={(e) =>
                    setCredentials({ ...credentials, username: e.target.value })
                  }
                  required
                />
              </div>

              <div className="form-field">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  data-testid="input-password"
                  placeholder="Enter password"
                  value={credentials.password}
                  onChange={(e) =>
                    setCredentials({ ...credentials, password: e.target.value })
                  }
                  required
                />
              </div>

              <Button
                type="submit"
                className="login-btn"
                data-testid="submit-login-btn"
                disabled={loading}
              >
                {loading ? "Logging in..." : "Login"}
              </Button>

              <p className="demo-credentials" data-testid="demo-credentials">
                Demo: admin / admin123
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

const HostPanel = () => {
  const navigate = useNavigate();
  const [scannedData, setScannedData] = useState(null);
  const [participants, setParticipants] = useState([]);
  const [scanner, setScanner] = useState(null);
  const [activeTab, setActiveTab] = useState("scan");

  useEffect(() => {
    const token = localStorage.getItem("hostToken");
    if (!token) {
      navigate("/host-login");
      return;
    }
    fetchParticipants();
  }, []);

  useEffect(() => {
    if (activeTab === "scan") {
      // delay initialization slightly so div exists
      setTimeout(() => {
        const qrElement = document.getElementById("qr-reader");
        if (qrElement) {
          if (scanner) {
            scanner.clear().catch(() => {});
          }
          initScanner();
        }
      }, 300);
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(() => {});
      }
    };
  }, [activeTab]);

  const initScanner = () => {
    try {
      const html5QrcodeScanner = new Html5QrcodeScanner(
        "qr-reader",
        { fps: 10, qrbox: 250 },
        false
      );

      html5QrcodeScanner.render(onScanSuccess, onScanError);
      setScanner(html5QrcodeScanner);
    } catch (err) {
      console.error("Scanner init failed:", err);
    }
  };

  const onScanSuccess = async (decodedText) => {
    try {
      const response = await axios.post(`${API}/verify`, {
        qr_data: decodedText,
      });
      setScannedData(response.data);
      toast.success(`Verified: ${response.data.name}`);
      fetchParticipants();
    } catch (error) {
      toast.error("Invalid QR code");
    }
  };

  const onScanError = () => {
    // ignore errors silently
  };

  const fetchParticipants = async () => {
    try {
      const response = await axios.get(`${API}/participants`);
      setParticipants(response.data);
    } catch (error) {
      console.error("Failed to fetch participants");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("hostToken");
    localStorage.removeItem("hostName");
    navigate("/host-login");
  };

  return (
    <div className="host-panel" data-testid="host-panel">
      <div className="panel-header" data-testid="panel-header">
        <h1 data-testid="panel-title">Host Verification Panel</h1>
        <Button
          onClick={handleLogout}
          variant="outline"
          data-testid="logout-btn"
        >
          Logout
        </Button>
      </div>

      <Tabs
        value={activeTab}
        onValueChange={setActiveTab}
        className="panel-tabs"
        data-testid="panel-tabs"
      >
        <TabsList data-testid="tabs-list">
          <TabsTrigger value="scan" data-testid="tab-scan">
            QR Scanner
          </TabsTrigger>
          <TabsTrigger value="list" data-testid="tab-list">
            Participants
          </TabsTrigger>
        </TabsList>

        <TabsContent value="scan" data-testid="scan-tab-content">
          <div className="scanner-section">
            <Card className="scanner-card" data-testid="scanner-card">
              <CardHeader>
                <CardTitle data-testid="scanner-title">Scan QR Code</CardTitle>
                <CardDescription data-testid="scanner-subtitle">
                  Point camera at participant's QR code
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* ✅ Scanner div must exist before init */}
                <div
                  id="qr-reader"
                  style={{ width: "300px" }}
                  data-testid="qr-reader"
                ></div>

                {scannedData && (
                  <div className="scanned-result" data-testid="scanned-result">
                    <h3 data-testid="result-title">Verification Result</h3>
                    <div className="result-details">
                      <p data-testid="result-name">
                        <strong>Name:</strong> {scannedData.name}
                      </p>
                      <p data-testid="result-email">
                        <strong>Email:</strong> {scannedData.email}
                      </p>
                      <p data-testid="result-phone">
                        <strong>Phone:</strong> {scannedData.phone}
                      </p>
                      <p data-testid="result-college">
                        <strong>College:</strong> {scannedData.college}
                      </p>
                      <p data-testid="result-status">
                        <strong>Status:</strong>
                        <span
                          className="verified-badge"
                          data-testid="verified-badge"
                        >
                          ✓ Verified
                        </span>
                      </p>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="list" data-testid="list-tab-content">
          <Card className="participants-card" data-testid="participants-card">
            <CardHeader>
              <CardTitle data-testid="participants-title">
                All Participants ({participants.length})
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div
                className="participants-list"
                data-testid="participants-list"
              >
                {participants.map((p) => (
                  <div
                    key={p.id}
                    className="participant-item"
                    data-testid={`participant-${p.id}`}
                  >
                    <div className="participant-info">
                      <h4 data-testid={`name-${p.id}`}>{p.name}</h4>
                      <p data-testid={`email-${p.id}`}>{p.email}</p>
                      <p data-testid={`college-${p.id}`}>
                        {p.college} - {p.year}
                      </p>
                    </div>
                    <div className="participant-status">
                      {p.verified ? (
                        <span
                          className="status-verified"
                          data-testid={`status-verified-${p.id}`}
                        >
                          ✓ Verified
                        </span>
                      ) : (
                        <span
                          className="status-pending"
                          data-testid={`status-pending-${p.id}`}
                        >
                          Pending
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <Toaster position="top-right" richColors />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/ticket/:id" element={<TicketPage />} />
          <Route path="/host-login" element={<HostLoginPage />} />
          <Route path="/host-panel" element={<HostPanel />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
