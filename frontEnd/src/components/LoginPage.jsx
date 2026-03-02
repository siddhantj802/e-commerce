import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {FieldDescription} from "@/components/ui/field"
import shopIcon from '../assets/shopping-bag.svg'
import { useNavigate } from "react-router-dom"
import { useContext,useState } from "react"
import {AuthContext} from '../features/Auth/AuthContext'
function LoginPage() {
    const navigate = useNavigate()
    const {login,logout} = useContext(AuthContext)
    const [userName,setUserName] = useState('')
    const [password,setPassword] = useState('')

    const handleFormSubmit = async(e)=>{
        e.preventDefault()
        const result = await login(userName,password)
        if(result.success){
            navigate('/')
        }
        else{alert('Error logging')}
    }
  return (
    <>
    <div className='fixed top-0 left-0 w-full bg-(--header-bg) text-(--text-primary) h-[10vh] flex p-5 justify-between items-center z-50'>
            <div className="flex items-center font-extrabold italic w-[30%]">
                <img src={shopIcon} alt="bag-icon" onClick={()=>navigate('/')}/>
                <h3>MYB</h3>
            </div>
    </div>
    <Card className="w-full max-w-sm mt-[22vh] ml-[35%]">

      <CardHeader>
        <CardTitle>Login to your account</CardTitle>
        <CardDescription>
          Enter your username below to login to your account
        </CardDescription>
        </CardHeader>
      <form onSubmit={handleFormSubmit}>
      <CardContent>
        
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="Username"
                onChange={(e)=>setUserName(e.target.value)}
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Forgot your password?
                </a>
              </div>
              <Input id="password" type="password" onChange={(e)=>setPassword(e.target.value)} required />
            </div>
          </div>
      </CardContent>
      <CardFooter className="flex-col gap-2 mt-3">
        <Button type="submit" className="w-full">
          Login
        </Button>
        <Button variant="outline" className="w-full">
          Login with Google
        </Button>
        <FieldDescription className="text-center">
            Don&apos;t have an account? <a href="#">Sign up</a>
        </FieldDescription>
      </CardFooter>
      </form>
    </Card>
  </>
  )
}
export default LoginPage