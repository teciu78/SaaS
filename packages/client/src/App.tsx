import { useEffect, useState } from 'react';
// import { Loader2Icon } from 'lucide-react';
import { Button } from './components/ui/button';

function App() {
   const [message, setMessage] = useState('');

   useEffect(() => {
      fetch('/api/hello')
         .then((res) => res.json())
         .then((data) => setMessage(data.message));
   }, []);

   return (
      <div className="p-4 ">
         <p className="font-bold text-3xl">{message}</p>
         {/* <Button size="sm" disabled>
      <Loader2Icon className="animate-spin" />
      Please wait</Button> */}
         <Button
            variant="destructive"
            className="hover:scale-105 transition-transform"
         >
            Destructive!
         </Button>
         <Button className="hover:bg-red-500 transition-colors">
            Test Red Hover
         </Button>
      </div>
   );
}

export default App;
