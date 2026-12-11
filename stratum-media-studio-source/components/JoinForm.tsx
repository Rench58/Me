'use client';

import { FormEvent, useState } from 'react';

export default function JoinForm(){
  const [notice,setNotice]=useState(false);
  function submit(event:FormEvent<HTMLFormElement>){
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const message=`Заявка в команду STRATUM MEDIA\nИмя: ${data.get('name')}\nНаправление: ${data.get('role')}\nКонтакт: ${data.get('contact')}\nО себе / портфолио: ${data.get('portfolio') || 'Не указано'}`;
    window.open(`https://t.me/D0G0NI?text=${encodeURIComponent(message)}`,'_blank','noopener,noreferrer');
    setNotice(true);
  }
  return <form className="join-form" onSubmit={submit}><div className="form-heading"><span>ПРИСОЕДИНИТЬСЯ</span><span>↗</span></div><h3>Давайте<br/>знакомиться.</h3><p>Расскажите о себе. Форма подготовит сообщение для Telegram — проверьте его и нажмите «Отправить» в чате.</p><label>Ваше имя<input name="name" required maxLength={100} autoComplete="name" placeholder="Как к вам обращаться" /></label><label>Направление<select name="role" required defaultValue=""><option value="" disabled>Выберите направление</option><option>Видеомонтаж</option><option>SMM</option><option>Дизайн</option><option>Маркетинг</option><option>Создание контента</option></select></label><label>Ваш контакт<input name="contact" required maxLength={150} placeholder="Telegram, email или телефон" /></label><label>О себе / портфолио<textarea name="portfolio" rows={3} maxLength={1500} placeholder="Опыт, ссылка на работы или пара слов о себе" /></label><button type="submit">Подготовить сообщение <span>↗</span></button>{notice&&<p className="form-notice" role="status">Открылся Telegram с подготовленной заявкой. Отправьте сообщение в чате @D0G0NI.</p>}<small>Условия участия обсуждаются индивидуально.</small></form>;
}
