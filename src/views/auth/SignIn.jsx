import { useState } from "react";
import { useForm, useController } from "react-hook-form";
import { Link } from "react-router-dom";
import { Form, Button, InputGroup } from "react-bootstrap";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import ForgotPasswordModal from "./ForgotPassword/ForgotPasswordModal";
import aimLogo from "../../assets/images/aim-logo.svg";
import "../../assets/styles/styles_auth.css";
import { useNavigate } from "react-router-dom";
import axiosCustom from "../../axios";
import Swal from "sweetalert2";

// NEW
const ControlledInput = ({
  name,
  label,
  control,
  rules,
  type,
  placeholder,
  togglePassword,
  handleToggle,
}) => {
  const {
    field,
    fieldState: { error },
  } = useController({ name, control, rules });

  const inputStyle =
    name === "idAuditor"
      ? { borderTopRightRadius: "5px", borderBottomRightRadius: "5px" }
      : {};
      

  return (
    <Form.Group controlId={name} className="mb-3">
      <Form.Label>{label}</Form.Label>
      <InputGroup>
        <Form.Control
          type={type}
          {...field}
          isInvalid={!!error}
          placeholder={placeholder}
          style={inputStyle}
        />
        {togglePassword && (
          <InputGroup.Text
            onClick={handleToggle}
            style={{ cursor: "pointer", borderRadius: "0 5px 5px 0" }}
          >
            {type === "password" ? <FaEye /> : <FaEyeSlash />}
          </InputGroup.Text>
        )}
        <Form.Control.Feedback type="invalid">
          {error?.message}
        </Form.Control.Feedback>
      </InputGroup>
    </Form.Group>
  );
};

function SignIn() {
  // -------------------- FE ---------------------------
  const [isDisabled, setIsDisabled] = useState(true); // Example: initially disabled
  // Forgot Password Modal
  const [showModal, setShowModal] = useState(false);
  // State to manage password visibility
  const [showPassword, setShowPassword] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  // -------------------- BE ---------------------------
  const navigate = useNavigate();

  const { control, handleSubmit } = useForm();

  // Sign in user
  const handleSignIn = async (signInInput) => {
    try {
      const response = await axiosCustom.post(`/auth/sign-in`, signInInput);

      if (response.status === 200) {
        localStorage.setItem("token", response.data.token);

        navigate("/dashboard");
      } else {
        Swal.fire({
          icon: "error",
          title: "Log masuk gagal",
          text: error.response.data.error,
        });
        console.log(response.data);
      }
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Log masuk gagal",
        text: error.response.data.error,
      });
      console.log(error); // Error related to API response or client side
    }
  };

  return (
    <div className="pg-container mobile-signin-pg-container">
      <Form
        className="signin-container form-container"
        onSubmit={handleSubmit(handleSignIn)}
      >
        <div className="form-header">
          <img className="aim-logo" src={aimLogo} alt="aim-logo" />
          <h1>Sistem Kesalahan Berulang</h1>
          <p>Masukkan maklumat log masuk anda</p>
        </div>

        {/*  NEW */}
        <ControlledInput
          name="idAuditor"
          label="Id Kakitangan"
          control={control}
          rules={{ required: "ID kakitangan diperlukan" }}
          type="text"
          placeholder="ID kakitangan anda"
        />

        <ControlledInput
          name="kataLaluanAuditor"
          label="Kata Laluan"
          control={control}
          rules={{
            required: "Kata laluan diperlukan",
            minLength: {
              value: 8,
              message: "Minima 8 karakter",
            },
            pattern: {
              value:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&\.])[A-Za-z\d@$!%*?&\.]{8,}$/,
              message:
                "Kata laluan mesti mengandungi sekurang-kurangnya satu huruf besar, satu huruf kecil, satu nombor, dan satu simbol khas.",
            },
          }}
          type={showPassword ? "text" : "password"}
          placeholder="Kata laluan anda"
          togglePassword
          handleToggle={() => setShowPassword(!showPassword)}
        />

        <div className="forgot-password">
          <Link
            to=""
            className={`auth-link ${isDisabled ? "disabled" : ""}`}
            onClick={(e) => {
              if (isDisabled) {
                e.preventDefault(); // Prevent the default click action
                return;
              }
              openModal(); // Open modal only if not disabled
            }}
          >
            Lupa Kata Laluan?
          </Link>
          {showModal && <ForgotPasswordModal onClose={closeModal} />}
        </div>

        <Button className="auth-btn" type="submit">
          {" "}
          Log Masuk{" "}
        </Button>

        <div className="create-acc">
          <p>
            Bagi pengguna baru, sila{" "}
            {
              <Link to="/sign-up" className="auth-link">
                tekan di sini
              </Link>
            }
          </p>
        </div>
      </Form>
    </div>
  );
}

export default SignIn;
