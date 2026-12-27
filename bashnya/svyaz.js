// Считаем паузу у каждого файла отдельно, включая чтение тела ответа.
export const QUIET=20000;
export async function grab(url,{signal,...options}={}){
  const controller=new AbortController();
  let timer;
  const arm=()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>controller.abort(new Error('Файл не загружается: '+url)),QUIET);
  };
  const cancel=()=>controller.abort(signal.reason);
  const stop=()=>{
    clearTimeout(timer);
    signal?.removeEventListener('abort',cancel);
  };
  if(signal?.aborted)cancel();
  else signal?.addEventListener('abort',cancel,{once:true});
  controller.signal.addEventListener('abort',stop,{once:true});
  arm();
  try{
    const response=await fetch(url,{...options,signal:controller.signal});
    if(!response.ok||!response.body){stop();return response}
    arm();
    const reader=response.body.getReader();
    const body=new ReadableStream({
      async pull(stream){
        try{
          const {value,done}=await reader.read();
          if(done){stop();stream.close();return}
          arm();stream.enqueue(value);
        }catch(error){stop();stream.error(error)}
      },
      cancel(reason){stop();return reader.cancel(reason)}
    });
    return new Response(body,{status:response.status,headers:response.headers});
  }catch(error){stop();throw error}
}
