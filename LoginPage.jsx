import {useState} from "react";
import {useNavigate, link} from "react-router-dom";

const API_URL =
import.meta.env.VITE_API_URL||"http://localhost:3000";

function LoginPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email:"",
        password:"",
    });
    const [error, SetError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        SetError("");
        setLoading(true);
        try{
            const response = await fetch(
           `${API_URL}/auth/login`,
           {
            method:"POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
           }
        );

        const data = await response.json();
        if (!response.ok) {
            throw new Error(
               data.message || "Login failed" 
            );
        }
        //Store JWT
        localStorage.setItem(
            "token",
            JSON.stringify(data.user)
        );
        navigate ("/");
        }catch(err) {
            setError (err.message);
        }finally{
            setLoading(false);
        }
    };
    return (
        <div className="authorcontainer">
            <h2>Login to your Account</h2>

            {error && <p className="error">{error}</p>}

            <form onSubmit ={handleSubmit}>
        <div>
            <label>Email Address</label>
            <input type="email" name="email" value={formData.email} onChange ={handleChange}
            placeholder ="Enter your email" required/>
        </div>
        
        <div>
            <label>Password</label>
            <input type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" required/>
        </div>
        <button type="submit" disabled={loading}>
            { loading? "logging in...": "login"}
        </button>
      </form>

      <p> Don't have an account? {""}
        <link to="/register">Register</link>
      </p>
    </div>
    );
}

export default LoginPage