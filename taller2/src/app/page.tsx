import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[#f4f3f1] p-4">
      <div className="relative flex flex-col md:flex-row bg-white rounded-2xl shadow-lg overflow-hidden w-full max-w-[1000px] h-auto md:h-[600px]">
        {/* Panel derecho con enlace de registro - Solo ajusté colores y posición */}
        <div className="absolute top-6 right-6 z-10">
          <p className="text-sm text-gray-500">
            Don't have an account?{" "}
            <a href="#" className="text-black font-bold hover:underline">
              Sign up
            </a>
          </p>
        </div>

        {/* Panel izquierdo con imagen - Solo ajusté el ancho y bordes */}
        <div className="flex items-center justify-center bg-[#f9f9f8] w-full md:w-[420px] h-64 md:h-full rounded-t-2xl md:rounded-l-2xl md:rounded-r-none">
          <div className="relative w-64 h-64 md:w-80 md:h-80">
            <Image 
              src="/logo-principal.png"
              alt="Logo principal" 
              width={320}  // Ancho específico
              height={320} // Alto específico
              className="object-contain"
            />  
          </div>
        </div>

        {/* Panel derecho con formulario - Solo ajusté estilos de texto y colores */}
        <div className="flex-1 flex items-center justify-center px-6 py-8 md:px-12 md:py-16">
          <div className="w-full max-w-md flex flex-col">
            <h2 className="text-3xl font-bold text-black mb-2">Sign in</h2>

            <p className="text-sm text-black font-bold mb-6">
              Sign in with Open account
            </p>
 
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button className="flex-1 flex items-center justify-center gap-2 text-black font-bold border rounded-lg border-gray-200 py-2.5 px-4 hover:bg-gray-50 transition-colors">
                <div className="relative w-5 h-5">
                  <Image 
                    src="/google-icon.svg" 
                    alt="Google" 
                    fill
                    className="object-contain" 
                  />
                </div>
                Google
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 text-black font-bold border rounded-lg border-gray-200 py-2.5 px-4 hover:bg-gray-50 transition-colors">
                <div className="relative w-5 h-5">
                  <Image 
                    src="/apple-icon.svg" 
                    alt="Apple" 
                    fill
                    className="object-contain" 
                  />
                </div>
                Apple ID
              </button>
            </div>

            <p className="text-sm text-black font-bold mb-4">
              Or continue with email address
            </p>

            <form className="flex flex-col gap-4">
              <div className="flex items-center bg-gray-100 border border-gray-200 rounded-lg px-3 py-2.5 gap-2">
                <div className="relative w-5 h-5">
                  <Image 
                    src="/email-icon.svg" 
                    alt="Email" 
                    fill
                    className="object-contain opacity-70" 
                  />
                </div>
                <input
                  type="email"
                  placeholder="tam@uila.net"
                  className="flex-1 outline-none bg-gray-100 text-black placeholder-black"
                />
              </div>

              <div className="flex items-center bg-gray-100 border border-gray-200 rounded-lg px-3 py-2.5 gap-2">
                <div className="relative w-5 h-5">
                  <Image 
                    src="/password-icon.svg" 
                    alt="Password" 
                    fill
                    className="object-contain opacity-70" 
                  />
                </div>
                <input
                  type="password"
                  placeholder="••••••••" 
                  className="flex-1 outline-none bg-gray-100 text-black placeholder-black"
                />
              </div>

              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg mt-2 transition-colors">
                Start tracking
              </button>
            </form>
          </div>
        </div>
      </div>  
    </main>
  );
}