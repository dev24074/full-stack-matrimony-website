import { useState } from 'react';

function PasswordInputComponent({ formData, handlePasswordChange, isLogin, passwordStrength }) {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div>
      <label className="text-sm font-semibold text-gray-700">Password</label>
      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          name="password"
          className="w-full mt-2 px-4 py-3 border rounded-xl text-gray-700 focus:ring-4 focus:ring-orange-400 focus:outline-none"
          required
          value={formData.password}
          onChange={handlePasswordChange}
        />
        <span
          className="absolute right-10 top-1/2 transform -translate-y-1/2 cursor-pointer text-xl"
          onClick={() => setShowPassword(!showPassword)}
          title={showPassword ? "Hide Password" : "Show Password"}
        >   
          {showPassword ? "🙈" : "👁️"}
        </span>
        {!isLogin && formData.password && (
          <span
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-xl"
            title={
              ['Very Weak 😟', 'Weak 😕', 'Fair 😐', 'Good 😊', 'Strong 😃'][passwordStrength]
            }
          >
            {['😟', '😕', '😐', '😊', '😃'][passwordStrength]}
          </span>
        )}
      </div>
    </div>
  );
}

export default PasswordInputComponent;
