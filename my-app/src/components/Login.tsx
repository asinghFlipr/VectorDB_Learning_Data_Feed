import { AuthForm } from './form/AuthForm'
import { useNavigate } from 'react-router-dom'

const Login = () => {
    const navigate = useNavigate();

  return (
    <div>
      <AuthForm 
      mode='login'
      />
    </div>
  )
}

export default Login