import Image from 'next/image';
import utilStyles from '../styles/utils.module.css';
import Link from 'next/link';

export default function Custom404Page() {
    return (
        <div style={{display:'grid', alignItems:'center', justifyContent:'center', textAlign: 'center', padding:'8px'}}>
            <h1 className={utilStyles.headingX1}> Oops!! - Page Not Found </h1> <br />
            <Image
                src={'/images/error-sign.avif'}
                alt='ERROR - 404 Page Node Found'
                width={240}
                height={240}
                style={{alignItems:'center', margin:'0 auto', borderRadius: '50%'}}
            />
            <Link href='/' style={{color:'blue', fontSize:'bold', textDecoration: 'underline'}}>Go back</Link>
        </div>
    )
}