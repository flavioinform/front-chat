import { useNavigate } from "react-router"

const ButtonOut = () => {  // ← tipo de retorno explícito
  const navigate = useNavigate()

  const handleLogout = (): void => {
    navigate("/login")
  }

  return (  // ← return y ( en la MISMA línea
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 border border-white/10 hover:border-white/20 transition-all duration-200 text-sm font-medium backdrop-blur-sm"
    >
      Cerrar sesión
    </button>
  )
}

export default ButtonOut