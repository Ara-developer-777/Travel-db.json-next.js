'use client'
export default function Langs({langs, currentLang}) {

  const changeLang = (code) => {
    const data = new Date();
    data.setFullYear(data.getFullYear() + 10);
    document.cookie = `lang=${code}; path=/; expires=${data}`;
    window.location.reload();
  }

  return (
    <div className='language-dropdown'>
        <div className='selected-lang'>
            <img src="/header/language.svg" alt="Lang" />
        </div>

        <div className='dropdown-menu'>
            {
                langs.map(elem => (
                    <p key={elem.id} onClick={() => changeLang(elem.code)}>{elem.code}</p>
                ))
            }
        </div>
    </div>
  )
}
