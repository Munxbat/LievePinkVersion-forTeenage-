export const Map = () => {
  return (
    <div className='contacts-map'>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2675.319897179996!2d106.92676333451824!3d47.891493355450855!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d9693e0c0ec3cb7%3A0x473dacadc8fb6e30!2sRiver%20Plaza!5e0!3m2!1smn!2smn!4v1759148669955!5m2!1smn!2smn"
        width='100%'
        height='450'
        style={{ border: 0 }}
        loading='lazy'
      ></iframe>
    </div>
  );
};
