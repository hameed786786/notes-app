import "./globals.css";
import { Toaster } from 'react-hot-toast';


export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
    >
      <body className="h-auto bg-blue-500 flex flex-col ">{children}
        <Toaster/>
      </body>
      
    </html>
  );
}
