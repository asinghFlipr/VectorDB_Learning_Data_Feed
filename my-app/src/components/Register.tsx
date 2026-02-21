import { AuthForm } from './form/AuthForm'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    const navigate = useNavigate();

  return (
    <div>
      <AuthForm 
      mode='register'
      />
    </div>
  )
}

export default Register