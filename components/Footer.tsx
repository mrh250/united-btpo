export default function Footer() {
    return (
      <footer className=" text-darkText py-6 mt-12" style={{ backgroundColor: "black" }}>
        <div className="container mx-auto text-center">
          <p>© {new Date().getFullYear()} United BTPO. All rights reserved.</p>
        </div>
      </footer>
    );
  }
  