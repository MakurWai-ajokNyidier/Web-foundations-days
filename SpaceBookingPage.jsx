import {useState, useEffect} from "react";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000";

function SpaceBookingPage() {
  const [spaces, setSpaces] = useState([]);

  const [formData, setFormData] = useState({
    spaceId: "",
    date: "",
    startTime: "",
    endTime: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load available spaces
  useEffect(() => {
    const fetchSpaces = async () => {
      try {
        const response = await fetch(
          `${API_URL}/spaces`
        );

        if (!response.ok) {
          throw new Error("Unable to load spaces");
        }

        const data = await response.json();

        setSpaces(Array.isArray(data) ? data : data.data || []);
      } catch (err) {
        setError(err.message);
      }
    };

    fetchSpaces();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (formData.startTime >= formData.endTime) {
      setError("End time must be later than start time.");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await fetch(
        `${API_URL}/space-bookings`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Booking failed"
        );
      }

      setMessage("Space successfully booked!");

      setFormData({
        spaceId: "",
        date: "",
        startTime: "",
        endTime: "",
      });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="booking-container">
      <h2>Book a Library Space</h2>

      {message && (
        <p className="success">{message}</p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      <form onSubmit={handleSubmit}>
        <div>
          <label>Select Space</label>

          <select
            name="spaceId"
            value={formData.spaceId}
            onChange={handleChange}
            required
          >
            <option value="">
              Choose a space
            </option>

            {spaces.map((space) => (
              <option
                key={space.id}
                value={space.id}
              >
                {space.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label>Booking Date</label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            min={new Date().toLocaleDateString("en-CA")}
            required
          />
        </div>

        <div>
          <label>Start Time</label>

          <input
            type="time"
            name="startTime"
            value={formData.startTime}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label>End Time</label>

          <input
            type="time"
            name="endTime"
            value={formData.endTime}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit">
          Submit Booking
        </button>
      </form>
    </div>
  );
}

export default SpaceBookingPage;
