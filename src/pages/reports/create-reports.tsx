import BaseButton from "@/components/base-components/base-button";
import BaseInput from "@/components/base-components/base-input";
import Container from "@/components/container";
import Dropdown from "@/components/formkit/dropdown";
import TextInput from "@/components/formkit/text-input";
import { RightOutlined } from "@ant-design/icons";
import emptyFile from "@assets/empty-file.gif";

const CreateReports = () => {
  return (
    <div className="w-[72%] pl-[31px] pt-[22px]">
      <div className="flex items-center gap-[5px]">
        <p className="text-12 text-grey font-bold">Vendor</p>
        <RightOutlined />
        <p className="text-12 text-teal font-bold">Create Vendor</p>
      </div>
      <Container style="pt-[41px] mt-[6px]">
        <div className="flex gap-[20px] my-[20px]">
          <div className="w-[450px]">
            <Dropdown
              label="Select Vendor Type"
              options={["here", "here", "here"]}
              style="w-full"
            />
          </div>
          <div className="w-[450px]">
            <TextInput label="Name" />
          </div>
        </div>
        <div>
          <div className="w-[93%] mb-[20px]">
            <BaseInput inputLabel="Add Image">
              <div className=" h-[93px] w-full flex flex-col justify-center items-center">
                <p className="text-12 text-grey">
                  Drop files here or click to upload.
                </p>
                <img src={emptyFile} className="w-[50px] h-[50px]" />
              </div>
            </BaseInput>
          </div>
        </div>
        <div className="flex gap-[20px] mb-[20px]">
          <div className="w-[450px]">
            <TextInput label="Primary Phone Number" />
          </div>
          <div className="w-[450px]">
            <TextInput label="Primary Email" />
          </div>
        </div>
        <div className="flex gap-[20px] mb-[20px]">
          <div className="w-[450px]">
            <TextInput label="Oxygen Account Number" />
          </div>
          <div className="w-[450px]">
            <TextInput label="Alternate Phone Number" />
          </div>
        </div>
        <div className="flex gap-[20px] mb-[20px]">
          <div className="w-[450px]">
            <Dropdown
              label="Location"
              options={["here", "here", "here"]}
              style="w-full"
            />
          </div>
          <div className="w-[450px]">
            <TextInput label="Alternate Email" />
          </div>
        </div>
        <div className="flex gap-[20px] mb-[20px]">
          <div className="w-[450px]">
            <TextInput label="Head Office Address" />
          </div>
          <BaseButton style="bg-teal flex justify-center items-center w-[450px] h-[44px]">
            <p className="text-14 text-white font-bold">Save</p>
          </BaseButton>
        </div>
      </Container>
    </div>
  );
};

export default CreateReports;
