import React from 'react';
import DateRange, { dayToMoment } from '../../components/dateRange';
import { Input, Form, Button, Slider, Row, Col, InputNumber } from "antd"
import "./detailGrid.less"

const styles = {
    marginTop: {
        marginTop: '20px',
    },
}

const formItemLayout = {
    labelCol: {
        span: 4
    },
    wrapperCol: {
        span: 20
    },
};

@Form.create()
class exportItem extends React.Component {

    constructor(props) {
        super(props)
        this.state = {
            waitTimeMinValue: 0, // 最小等待时间
            wartTimeMaxValue: 0, // 最大等待时间
            waitCountMinValue: 0, // 柜子累计次数(最小)
            waitCountMaxValue: 0, // 柜子累计次数(最大)
        }
    }

    handleSubmit = (e) => {
        e && e.preventDefault();
        const { waitTimeMinValue, wartTimeMaxValue, waitCountMinValue, waitCountMaxValue, } = this.state
        const { type } = this.props
        this.props.form.validateFields((err, values) => {
            if (err) {
                return;
            }
            if (waitTimeMinValue > wartTimeMaxValue) {
                values.waitTimeMin = wartTimeMaxValue
                values.wartTimeMax = waitTimeMinValue
            } else {
                values.waitTimeMin = waitTimeMinValue
                values.wartTimeMax = wartTimeMaxValue
            }
            if (type === 1) {
                if (waitCountMinValue > waitCountMaxValue) {
                    values.waitCountMin = waitCountMaxValue
                    values.waitCountMax = waitCountMinValue
                } else {
                    values.waitCountMin = waitCountMinValue
                    values.waitCountMax = waitCountMaxValue
                }
            }

            if (values.time) {
                values.startTime = values.time[0] ? values.time[0].format('YYYY-MM-DD HH:mm:ss') : ''
                values.endTime = values.time[1] ? values.time[1].format('YYYY-MM-DD HH:mm:ss') : ''
            }
        })
    }

    render() {
        const { waitTimeMinValue, wartTimeMaxValue, waitCountMinValue, waitCountMaxValue, } = this.state
        const { form: { getFieldDecorator, setFieldsValue }, type } = this.props
        return (
            <div>
                <div style={styles.marginTop}>
                    <Form>
                        <Form.Item
                            label="开始结束时间"
                        >
                            {getFieldDecorator('time')(
                                <DateRange
                                    defaultRange={[1, 7, 30, 0]}
                                />)}

                        </Form.Item>
                        <Form.Item
                            label="柜子sno"
                        >
                            {getFieldDecorator('sno', {
                                rules: [{ message: '请输入柜子sno', whitespace: true }],
                            })(<Input />)}
                        </Form.Item>
                        <Form.Item
                            label="站点名称"
                        >
                            {getFieldDecorator('name', {
                                rules: [{ message: '请输入站点名称', whitespace: true }],
                            })(<Input />)}
                        </Form.Item>
                        <Form.Item
                            label="最小等待时间(分钟)"
                        >
                            {getFieldDecorator('waitTimeMin')(
                                <Row>
                                    <Col span={12}>
                                        <Slider
                                            min={0}
                                            max={1440}
                                            onChange={val => { this.setState({ waitTimeMinValue: val }); setFieldsValue({ waitTimeMin: val }) }}
                                            value={typeof waitTimeMinValue === 'number' ? waitTimeMinValue : 0}
                                        />
                                    </Col>
                                    <Col span={4}>
                                        <InputNumber
                                            min={0}
                                            max={1440}
                                            style={{ marginLeft: 16 }}
                                            value={waitTimeMinValue}
                                            onChange={val => {
                                                let newVal = Number(String(val).replace(/[\D]/ig, ""))
                                                this.setState({ waitTimeMinValue: newVal })
                                                setFieldsValue({ waitTimeMin: newVal })
                                            }
                                            }
                                        />
                                    </Col>
                                </Row>)}
                        </Form.Item>
                        <Form.Item
                            label="最大等待时间(分钟)"
                        >
                            {getFieldDecorator('wartTimeMax')(
                                <Row>
                                    <Col span={12}>
                                        <Slider
                                            min={0}
                                            max={1440}
                                            onChange={val => { this.setState({ wartTimeMaxValue: val }); setFieldsValue({ wartTimeMax: val }) }}
                                            value={typeof wartTimeMaxValue === 'number' ? wartTimeMaxValue : 0}
                                        />
                                    </Col>
                                    <Col span={4}>
                                        <InputNumber
                                            min={0}
                                            max={1440}
                                            style={{ marginLeft: 16 }}
                                            value={wartTimeMaxValue}
                                            onChange={val => {
                                                let newVal = Number(String(val).replace(/[\D]/ig, ""))
                                                this.setState({ wartTimeMaxValue: newVal })
                                                setFieldsValue({ wartTimeMax: newVal })
                                            }
                                            }
                                        />
                                    </Col>
                                </Row>)}
                        </Form.Item>
                        {
                            type === 1 ?
                                <Form.Item
                                    label="柜子累计次数(最小)"
                                >
                                    {getFieldDecorator('waitCountMin')(
                                        <Row>
                                            <Col span={12}>
                                                <Slider
                                                    min={0}
                                                    max={1440}
                                                    onChange={val => { this.setState({ waitCountMinValue: val }); setFieldsValue({ waitCountMin: val }) }}
                                                    value={typeof waitCountMinValue === 'number' ? waitCountMinValue : 0}
                                                />
                                            </Col>
                                            <Col span={4}>
                                                <InputNumber
                                                    min={0}
                                                    max={1440}
                                                    style={{ marginLeft: 16 }}
                                                    value={waitCountMinValue}
                                                    onChange={val => {
                                                        let newVal = Number(String(val).replace(/[\D]/ig, ""))
                                                        this.setState({ waitCountMinValue: newVal })
                                                        setFieldsValue({ waitCountMin: newVal })
                                                    }
                                                    }
                                                />
                                            </Col>
                                        </Row>)}
                                </Form.Item>
                                : null
                        }
                        {
                            type === 1 ?
                                <Form.Item
                                    label="柜子累计次数(最大)"
                                >
                                    {getFieldDecorator('waitCountMax')(
                                        <Row>
                                            <Col span={12}>
                                                <Slider
                                                    min={0}
                                                    max={1440}
                                                    onChange={val => { this.setState({ waitCountMaxValue: val }); setFieldsValue({ waitCountMax: val }) }}
                                                    value={typeof waitCountMaxValue === 'number' ? waitCountMaxValue : 0}
                                                />
                                            </Col>
                                            <Col span={4}>
                                                <InputNumber
                                                    min={0}
                                                    max={1440}
                                                    style={{ marginLeft: 16 }}
                                                    value={waitCountMaxValue}
                                                    onChange={val => {
                                                        let newVal = Number(String(val).replace(/[\D]/ig, ""))
                                                        this.setState({ waitCountMaxValue: newVal })
                                                        setFieldsValue({ waitCountMax: newVal })
                                                    }
                                                    }
                                                />
                                            </Col>
                                        </Row>)}
                                </Form.Item>
                                : null
                        }
                    </Form>
                </div>
            </div >
        )
    }
}

export default exportItem;