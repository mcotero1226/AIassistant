import { Button, message, Modal, Steps } from "antd";
import { FirstStep } from "./first-step";
import { useState } from "react";
import { useForm, type FieldErrors, type UseFormRegister } from "react-hook-form";
import { SecondStep } from "./second-step"



type ModalAssistantProps = {
    isModalOpen: boolean;
    handleOk: () => void;
    handleCancel: () => void;
};

type StepProps = {
    register: UseFormRegister<FormData>;
    errors: FieldErrors<FormData>;

};
export type StepTwoProps = {
    register: UseFormRegister<FormData>;
    errors: FieldErrors<FormData>;
    watch: UseFormWatch<FormData>;
};


type FormData = {
    name: string;
    language: string,
    tone: string,
    medium: number
    short: number
    long: number

};

const ModalAssistant = ({
    handleCancel,
    handleOk,
    isModalOpen,
}: ModalAssistantProps) => {
    const [current, setCurrent] = useState(0);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        trigger,
        watch,
        getValues
    } = useForm<FormData>();

    const steps = [
        {
            title: 'First',
            content: <FirstStep register={register} errors={errors} />,
        },
        {
            title: 'Second',
            content: <SecondStep register={register} errors={errors} watch={watch} />,
        },
    ];

    const onSubmit = (data: FormData) => {
        console.log(data);
        reset()
    };

    const next = async () => {
        let valid = false;

        if (current === 0) {
            valid = await trigger(["name", "language", "tone"]);
        }
        if (current === 1) {
            valid = await trigger(["medium", "short", "long"]);

            if (!valid) return;

            const { short, medium, long } = getValues();
            const total = short + medium + long;

            if (total !== 100) {
                message.error("La suma de Short, Medium y Long debe ser 100%");
                return;
            }

        }

        if (valid) setCurrent(current + 1);

    };

    const prev = () => {
        setCurrent(current - 1);

    };

    const items = steps.map((item) => ({ key: item.title, title: item.title }));

    return (
        <Modal
            open={isModalOpen}
            onCancel={handleCancel}
            width={800}
            centered
            footer={null}
            className="p-10"
            closable={false}
        >
            <>
                <form
                    onSubmit={handleSubmit(onSubmit)}
                >
                    <Steps className="mt-10" current={current} items={items} />
                    <div className="my-10">{steps[current].content}</div>
                    <div style={{ marginTop: 24 }} className="flex justify-end">
                        {current < steps.length - 1 && (
                            <Button type="primary" onClick={() => {
                                next()
                            }}>
                                Next
                            </Button>
                        )}
                        {current === steps.length - 1 && (
                            <Button type="primary" onClick={() => {
                                message.success('Processing complete!')
                                handleOk()
                            }}>
                                Done
                            </Button>
                        )}
                        {current > 0 && (
                            <Button style={{ margin: '0 8px' }} onClick={() => prev()}>
                                Previous
                            </Button>
                        )}
                    </div>
                </form>

            </>
        </Modal>
    );
};

export { ModalAssistant };
export type { StepProps }