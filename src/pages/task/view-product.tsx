import Container from "@/components/container";
import { formatAmount } from "@/utilities";
import { RightOutlined } from "@ant-design/icons";
import productImage from "@assets/images/product-image.png";
import thumbnail1 from "@assets/images/thumbnail-1.png";
import thumbnail2 from "@assets/images/thumbnail-2.png";
import thumbnail3 from "@assets/images/thumbnail-3.png";
import thumbnail4 from "@assets/images/thumbnail-4.png";
import sampleBrandLogo from "@assets/images/jumia-logo.png";

const ViewProduct = () => {
  return (
    <div className="w-[80%] ml-[31px] pt-[14px]">
      <div className="flex items-center gap-[5px]">
        <p className="text-12 text-grey font-bold">Products</p>
        <RightOutlined />
        <p className="text-12 text-teal font-bold">View Product</p>
      </div>
      <div className="flex gap-[37px] mt-[19px]">
        <div>
          <div className="rounded-md w-[236px] pt-2 h-[426px] bg-[#f5f5f5]">
            <div className="bg-white w-[200px] mx-auto">
              <img src={productImage} />
            </div>
            <div className="ml-[17px]">
              <p className="text-16 font-bold text-[#002639] py-[5px]">
                Samsung Galaxy A04s,
              </p>
              <p className="text-16 font-bold text-[#002639] pb-[15px]">
                {formatAmount(300000)}
              </p>
              <p className="text-14 font-bold text-[#7398B3] pb-[15px]">
                {formatAmount(300000)}
              </p>
              <div className="flex gap-[10px]">
                <img src={thumbnail1} />
                <img src={thumbnail2} />
                <img src={thumbnail3} />
                <img src={thumbnail4} />
              </div>
            </div>
          </div>
          <Container style="bg-white-700 pl-2 pt-2 mt-5">
            <div className="flex gap-[15px]">
              <div>
                <p className="font-bold text-[#002639]">Product category</p>
                <p className="text-13 text-grey">Mobile phone</p>
              </div>
              <div>
                <p className="font-bold text-[#002639]">Ram</p>
                <p className="text-13 text-grey">64GB</p>
              </div>
            </div>
            <div className="flex gap-[10px] pt-5">
              <div>
                <p className="font-bold text-[#002639]">Ram</p>
                <p className="text-13 text-grey">64GB</p>
              </div>
              <div>
                <p className="font-bold text-[#002639]">Brand</p>
                <p className="text-13 text-grey">Samsung</p>
              </div>
            </div>
          </Container>
          <Container style="mt-5">
            <div className="bg-[#edf7ed] flex gap-[7px] items-center w-[123px] h-[36px] p-[5px]">
              <div className="w-[10px] h-[10px] bg-[#4CAF50] rounded-lg"></div>
              <p className="text-14 font-bold text-[#4CAF50]">Approved</p>
            </div>
            <p className="pt-2 text-12 text-grey font-bold">Approved on</p>
            <p className="text-13 text-[#002639] pt-2">3/12/2023 1:22pm</p>
          </Container>
        </div>
        <div className="w-[605px] h-[571px]">
          <Container style="p-5">
            <div className="flex justify-between items-center">
              <p className="text-14 font-bold text-[#002639]">
                Product Description
              </p>
              <img src={sampleBrandLogo} />
            </div>
            <div>
              <p className="font-[600] text-13 text-grey">
                6.7 inch Super- Retina XDR display with Promotion for a faster,
                more responsive feel Cinematic mode with shallow depth of fields
                and shifts focus automatically in your videos. Pro camera system
                with new 12MP Telephoto, Wide and Ultra Wide Cameras; LiDAR
                Scanner; 6x optical zoom range; macro photography; Photographic
                styles, ProRes video, Smart HDR 4, Night mode, Apple ProRAW, 4K
                Dolby Vision HDR recording (12MP + 12MP+ 12MP)
              </p>
            </div>
            <div className="flex gap-[19px] mt-5">
              <div className="bg-[#f5f5f5] p-5 w-[300px]">
                <p className="text-14 font-bold text-[#002639]">Key Features</p>
                <ul>
                  <li>
                    <span className="text-13 text-grey">Display</span>:{" "}
                    <span className="text-13 text-[#002639]">
                      6.7 inch (720 x1600)
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Processor</span>:{" "}
                    <span className="text-13 text-[#002639]">Unison T606</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Front Camera</span>:{" "}
                    <span className="text-13 text-[#002639]">12MP</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Rear Camera</span>:{" "}
                    <span className="text-13 text-[#002639]">12MP + 12MP</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">RAM</span>:{" "}
                    <span className="text-13 text-[#002639]">6GB</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Storage</span>:{" "}
                    <span className="text-13 text-[#002639]">128GB</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Battery Capacity</span>:{" "}
                    <span className="text-13 text-[#002639]">5000mAh</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">OS</span>:{" "}
                    <span className="text-13 text-[#002639]">Android 11</span>
                  </li>
                </ul>
              </div>
              <div className="bg-[#f5f5f5] p-5 w-auto">
                <p className="text-14 font-bold text-[#002639]">
                  Specifications
                </p>
                <ul>
                  <li>
                    <span className="text-13 text-grey">SKU</span>:
                    <span className="text-13 text-[#002639]">
                      AP044MJHU78HSNIKAN
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Product Line</span>:
                    <span className="text-13 text-[#002639]">
                      Missoula Gadgets
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Model</span>:
                    <span className="text-13 text-[#002639]">
                      iPhone 13 Pro Max
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">
                      Size(L x W x H cm)
                    </span>
                    :{" "}
                    <span className="text-13 text-[#002639]">
                      160.8 x 78.1 x 7,7mm (6.33 x 3.07 x 0.30 in)
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Weight (kg)</span>:{" "}
                    <span className="text-13 text-[#002639]">0.24</span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Colour</span>:{" "}
                    <span className="text-13 text-[#002639]">
                      Midnight blue
                    </span>
                  </li>
                  <li>
                    <span className="text-13 text-grey">Main Material</span>:
                    <span className="text-13 text-[#002639]">
                      Alloyed Material
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <p className="font-bold text-14 text-[#002639] pt-2">Shipping</p>
            <p className="text-13 text-grey">
              Estimated delivery time is 1-3 days
            </p>
          </Container>
        </div>
      </div>
    </div>
  );
};

export default ViewProduct;
