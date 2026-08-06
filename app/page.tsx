import Image from "next/image";
import styles from "./index.module.css";

import { Button } from "../components/ui/button";

import Link from "next/link";
//TODO: ADD mobile

export default function Home() {
  return (
    <div>
      <section className="relative h-screen md:overflow-hidden ">
        {/*
        <Image
          src="/warehouse.jpg"
          alt="Warehouse"
          fill
          className="-z-10 object-cover blur-xs scale-105"
          priority
        />
        */}
        <div className="absolute top-7 left-15 right-15 flex items-center justify-between bg-white rounded-4xl px-6 py-4 shadow-xl">
          <div className="cursor-pointer">Logo</div>

          <div className="flex gap-8">
            <a className="cursor-pointer">Home</a>
            <a className="cursor-pointer">Features</a>
            <a className="cursor-pointer">Pricing</a>
          </div>
          <div className="flex gap-3 items-center">
            <Link className="cursor-pointer" href="/signin">
              Login
            </Link>
            <Button>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
        <div className="absolute top-1/2 left-15 right-15 -translate-y-30 flex flex-col gap-y-6">
          <h1 className="text-2xl font-bold ">Inventory Management</h1>
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Proin
            facilisis vehicula malesuada. Curabitur mattis turpis quis arcu
            scelerisque facilisis et sit amet augue. Vestibulum vitae erat
            porttitor, varius tortor sit amet, auctor magna. Fusce tellus risus,
            dictum quis tellus quis, dignissim faucibus massa. Etiam nisi
            turpis, pretium in erat at, consequat ultrices nisl. Aliquam ac mi
            hendrerit, imperdiet augue et, tempus ex. Aliquam vel eleifend urna.
            Integer vel ligula vel mauris ultricies interdum. Etiam cursus vel
            quam et condimentum. Nulla auctor dignissim tortor, eget suscipit
            enim congue vitae. Duis ultrices condimentum mattis. Proin malesuada
            dui in mauris molestie ullamcorper. Cras semper ornare fermentum. In
            accumsan orci a mattis congue. Donec purus enim, lobortis vel magna
            non, rhoncus convallis felis. Aliquam turpis quam, dictum eu ligula
            in, porttitor sollicitudin mauris. Pellentesque at leo non metus
            malesuada cursus. Vestibulum accumsan tellus eget luctus semper.
            Vivamus vitae justo eget ante ornare pellentesque nec a metus. Donec
            mattis vel mauris sed imperdiet. Pellentesque vitae mi volutpat,
            ultricies mi nec, tincidunt tellus. Integer mollis in lorem eget
            finibus. Pellentesque fermentum, nunc et pretium luctus, erat velit
            hendrerit metus, in volutpat dui est id risus.
          </p>
          <Button className="w-fit pr-3 pl-3">
            {" "}
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
