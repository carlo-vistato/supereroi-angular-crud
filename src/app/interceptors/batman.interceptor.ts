import { HttpHandlerFn, HttpRequest, HttpResponse } from "@angular/common/http";
import { map, tap } from "rxjs";
import { Supereroe } from "../models/supereroe.model";

export const batmanInterceptor = (req: HttpRequest<any>, next: HttpHandlerFn) => {
  return next(req).pipe(
    // tap è un operatore RxJS che permette di eseguire un azione per ogni messaggio emesso senza modificarlo
    tap((response) => {
        console.log('Intercepted response:', response);
        // nella pipe, oltre alla response (type=4, HttpEventType), mi arriva anche il messaggio di Sent (type=0), quindi filtro i messaggi prendendo solo la response (type=4)
        // Se la risposta è di tipo HttpResponse, verifico che abbia lo status 200, e che l'url contiene 'supereroi' e il metodo è GET perche specificatamente controllare solo le richiste di tipo http://localhost:3000/supereroi/:id
        if (response instanceof HttpResponse && response.status === 200 && req.url.includes('supereroi') && req.method === 'GET') {
            // verifico che il supereroe sia Batman
            if ((response.body as Supereroe)?.nome === 'Batman')
                alert('Batman non è un supereroe!');
        }
    }),
    // map è un operatore RxJS che permette di trasformare ogni messaggio emesso, infatti modifichiamo i poteri del supereroe SOLO quando il supereroe è Batman
    map((response) => {
        if (response instanceof HttpResponse && response.status === 200 && req.url.includes('supereroi') && req.method === 'GET')
            if (response.body &&(response.body as Supereroe)?.nome === 'Batman')
                (response.body as Supereroe).poteri = ['Batman non è un supereroe!'];
        return response;
    })
  );
}