import Link from 'next/link';

export const AboutDiscount = () => {
  return (
    <>
      {/* <!-- BEGIN DISCOUNT --> */}
      <div
        className='discount discount-about js-img'
        style={{ backgroundImage: `url('/assets/img/discount-bg2.jpg')` }}
      >
        <div className='wrapper'>
          <div className='discount-info'>
            <span className='saint-text'>Success story</span>
            <h2>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce fringilla diam eget elit tempus semper. 
            </p>
            <p className='discount-info__sm'>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce fringilla diam eget elit tempus semper. Aenean suscipit, libero nec feugiat aliquam, augue sem tristique est, quis feugiat mi velit vitae ante. Aliquam nec risus quam. Cras porta sodales nisi ac laoreet. Nam at malesuada ligula. Sed sodales ante consectetur neque egestas, sed rhoncus ipsum dictum. Mauris in nunc faucibus, venenatis arcu at, dignissim nisi. Suspendisse potenti. Vivamus sodales nec massa sed porttitor. Aenean aliquet aliquam eros, a accumsan dolor porta sed.
            </p>
            <Link href='/shop'>
              <a className='btn'>Shop now</a>
            </Link>
          </div>
        </div>
      </div>
      {/* <!-- DISCOUNT EOF   --> */}
    </>
  );
};
