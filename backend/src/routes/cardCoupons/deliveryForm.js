/**
 *
 */
import React, { Component } from 'react';
import { Form, Input, Col, Row, Button, Icon, Select, Modal, Card, Radio, Checkbox, Upload, Table, message } from 'antd';
import { connect } from 'dva';
import { cardCouponsDispatch } from '../../services/cardCoupons';
import { config } from '../../configs';
import { isSuccess } from '../../configs/error';
import axios from 'axios';
import OperTable, { columns } from './operTable';
import { getVersion } from '../../utils/request';

const FormItem = Form.Item;
const Option = Select.Option;
const RadioGroup = Radio.Group;
const api = config.api;

const styles = {
    uploadPreview: {
        width: '250px',
        height: '100px',
        border: '1px dashed rgba(0,0,0,0.2)',
        textAlign: 'center',
        lineHeight: '100px',
        fontSize: '40px',
        color: '#909090',
        cursor: 'pointer',
    },
    image: {
        width: '100%',
        height: '100%',
    },
};


class Delivery extends Component {
    state = {
        selList: [],
        isAll: 1
    }
    componentWillMount() {
        const { dispatch, id } = this.props;
        if (id) dispatch({ type: 'cardCoupons/info', id });
    }
    // componentWillReceiveProps(nextProps) {
    //     if (this.props.cardCoupons.submit !== nextProps.cardCoupons.submit) {
    //         this.submit();
    //     }
    //     if (this.props.cardCoupons.cancel !== nextProps.cardCoupons.cancel) {
    //         this.onCancel();
    //     }
    // }
    componentWillReceiveProps(nextProps) {
        if (this.props.cardCoupons.cancel !== nextProps.cardCoupons.cancel) {
            this.onCancel();
        }
        if (this.props.cardCoupons.submit !== nextProps.cardCoupons.submit) {
            this.submit();
        }
        if (this.props.cardCoupons.info !== nextProps.cardCoupons.info) {
            this.setValue(nextProps.cardCoupons.info);
        }
    }

    setValue = ({ cover, dispatchApp, dispatchWeb, limitOperatorList, limitProduct, sequence, cardId }) => {
        const { setFieldsValue } = this.props.form;
        this.setState({
            avatarUrl: cover, dispatchApp, dispatchWeb,
            isAll: limitOperatorList ? 0 : 1,
            selList: limitOperatorList || []
        }, () => {
            setFieldsValue({
                cardId, sequence, productId: limitProduct ? limitProduct.id : '00'
            });
        });
    };

    // 隐藏modal
    onCancel = () => {
        const { dispatch } = this.props;
        // 设置默认空值
        this.setValue({
            cover: undefined, dispatchApp: undefined, dispatchWeb: undefined,
            limitProduct: { id: undefined },
            sequence: undefined, cardId: undefined
        });
        this.setState({ selectedRowKeys: [], selKeys: [] });
        dispatch({
            type: 'cardCoupons/hideModal',
        });
    }

    onAvatarChange = async (file) => {
        const formData = new FormData();
        formData.append('cover', file);
        const Authorization = localStorage.getItem('access_token');
        const res = await axios.post(config.api.cardCouponsCover, formData, { headers: { Authorization } });
        if (isSuccess(res.data)) {
            this.setState({ avatarUrl: res.data.data.cover });
        }
    }

    onAvatarChange = async (file) => {
        const formData = new FormData();
        formData.append('cover', file);
        const Authorization = localStorage.getItem('access_token');
        const res = await axios.post(api.cardCouponsCover, formData, {
            headers: {
                Authorization,
                Version: getVersion(api.cardCouponsCover)
            }
        });
        if (isSuccess(res.data)) {
            this.setState({ avatarUrl: res.data.data.cover });
        }
    }

    // 提交表单
    submit = () => {
        const { dispatch, form, id } = this.props;
        const { avatarUrl } = this.state;
        form.validateFields(async (err, values) => {
            if (err) return;
            const { dispatchApp, dispatchWeb, isAll, selList } = this.state;
            const ids = selList.map(v => v.id);
            if (!dispatchApp && !dispatchWeb) {
                message.warn('请选择投放渠道');
                return;
            }
            if (!isAll && !selList.length) {
                message.warn('请指定运营商');
                return;
            }
            // if (dispatchApp && !avatarUrl) {
            //     message.warn('请上传卡劵封面');
            //     return;
            // }
            if (!avatarUrl) {
                message.warn('请上传卡劵封面');
                return;
            }
            const { cardId, productId, sequence } = values;
            const data = {
                cardId,
                sequence,
                productId: productId === '00' ? '' : productId,
                cover: avatarUrl,
                dispatchApp: dispatchApp ? 1 : 0,
                dispatchWeb: dispatchWeb ? 1 : 0,
                operatorIdList: isAll ? null : ids
            };
            const res = await cardCouponsDispatch(data);
            if (isSuccess(res)) {
                message.success(id ? '修改投放信息成功' : '投放成功');
                if (id) return;
                this.setValue({
                    avatarUrl: undefined, dispatchApp: undefined, dispatchWeb: undefined,
                    cardId: '', sequence: '', productId: '',
                    isAll: 1, selList: []
                });
                dispatch({
                    type: 'cardCoupons/query',
                    payload: {
                        size: 10,
                        current: 1,
                        query: {},
                    },
                });
                this.onCancel();
            }
        });
    }
    select = (selectedRowKeys, selectedRows) => {
        this.setState({ selectedRowKeys, selectedRows });
    }
    addOper = () => {
        const { selectedRows, selList } = this.state;
        if (!selectedRows || !selectedRows.length) {
            message.warning('请选择运营商');
            return;
        }
        this.setState({ selList: selList.concat(selectedRows), addModal: false });
    }
    // deleteOper = async () => {
    //     const { selKeys, selList, avatarUrl, dispatchApp, dispatchWeb, isAll,selList } = this.state;
    //     if (!selKeys || !selKeys.length) {
    //         message.warning('请选择要删除的选项');
    //         return;
    //     }

    //     const ids = selList.map(v => v.id);
    //     const { cardId, productId, sequence } = values;
    //     const data = {
    //         cardId,
    //         sequence,
    //         productId: productId === '00' ? '' : productId,
    //         cover: avatarUrl,
    //         dispatchApp: dispatchApp ? 1 : 0,
    //         dispatchWeb: dispatchWeb ? 1 : 0,
    //         operatorIdList: isAll ? null : ids
    //     };
    //     const res = await cardCouponsDispatch(data);
    //     if (isSuccess(res)) {
    //         message.success(id ? '修改投放信息成功' : '投放成功');
    //         if (id) return;
    //         this.onCancel();
    //     }
    // }
    select = (selectedRowKeys, selectedRows) => {
        this.setState({ selectedRowKeys, selectedRows });
    }
    addOper = () => {
        const { selectedRows, selList } = this.state;
        if (!selectedRows || !selectedRows.length) {
            message.warning('请选择运营商');
            return;
        }
        this.setState({ selList: selList.concat(selectedRows), addModal: false });
    }
    deleteOper = () => {
        const { selKeys, selList } = this.state;
        if (!selKeys || !selKeys.length) {
            message.warning('请选择要删除的选项');
            return;
        }
        const arr = selList.filter(v => !selKeys.some(s => s === v.id));
        this.setState({ selList: arr, selKeys: [] });
    }

    render() {
        const { form: { getFieldDecorator }, cardCoupons, id, undispatchCardList } = this.props;
        const { avatarUrl, isAll, selList, addModal, selectedRowKeys, selKeys, dispatchApp, dispatchWeb } = this.state;
        const { list, pList } = cardCoupons;
        const cardList = id ? list : undispatchCardList;
        const rowSelection = {
            onChange: (keys) => { this.setState({ selKeys: keys }); },
            selectedRowKeys: selKeys
        };
        return (
            <Form>
                <Card noHovering title="投放信息">
                    <Row>
                        <Col span={8}>
                            <FormItem label="选择卡劵" >
                                {getFieldDecorator('cardId', {
                                    rules: [
                                        { required: true, message: '请选择卡劵' },
                                    ],
                                })(
                                    <Select placeholder="请选择卡劵" disabled={id}>
                                        {cardList.map(i => (<Option value={i.cardId} key={i.cardId}>{i.title}</Option>))}
                                    </Select>
                                )}
                            </FormItem>
                        </Col>
                        <Col span={8}>
                            <FormItem label="选择渠道" >
                                <Checkbox onChange={(e) => this.setState({ dispatchWeb: e.target.checked })} checked={dispatchWeb}>微信</Checkbox>
                                <Checkbox onChange={(e) => this.setState({ dispatchApp: e.target.checked })} checked={dispatchApp}>APP</Checkbox>
                            </FormItem>
                        </Col>
                    </Row>
                    {/* {dispatchApp ? ( */}
                    <Row>
                        <Col span={14}>
                            <FormItem label="卡劵封面" required>
                                <Upload beforeUpload={this.onAvatarChange} showUploadList={false} customRequest={() => { }}>
                                    <div style={styles.uploadPreview}>
                                        {avatarUrl ? (<img src={avatarUrl} style={styles.image} />) : <Icon type="plus" />}
                                    </div>
                                    <p style={{ paddingTop: '10' }}>建议选择400*200尺寸的图片，类型：jpg、png</p>
                                </Upload>
                            </FormItem>
                        </Col>
                        <Col span={8}>
                            <FormItem label="卡劵展示顺序" >
                                {getFieldDecorator('sequence', {
                                    rules: [
                                        { required: true, message: '请输入数字设置顺序' },
                                        { pattern: /^(\+?[1-9]\d{0,2}|\+?1000)$/, message: '请输入1～1000的整数' }
                                    ],
                                })(
                                    <Input />
                                )}
                            </FormItem>
                        </Col>
                    </Row>
                    {/* ) : null} */}
                </Card>
                <Card noHovering title="使用限制">
                    <Row gutter={24}>
                        <Col span={8}>
                            <FormItem label="适用产品" required>
                                {getFieldDecorator('productId', {
                                    rules: [
                                        { required: true, message: '请选择产品' },
                                    ],
                                })(
                                    <Select placeholder="请选择适用的产品">
                                        <Option value={'00'} >全部产品</Option>
                                        {pList.map(i => (<Option value={i.id} key={i.id}>{i.name}</Option>))}
                                    </Select>
                                )}
                            </FormItem>
                        </Col>
                    </Row>
                    <Row gutter={24}>
                        <Col span={24}>
                            <FormItem label="适用运营商" required>
                                <Radio checked={isAll} onChange={(e) => this.setState({ isAll: e.target.checked })}>全部运营商适用</Radio>
                                <Radio checked={!isAll} onChange={(e) => this.setState({ isAll: !e.target.checked })}>指定运营商适用</Radio>
                                {!isAll ? [
                                    <Button icon="plus" type="primary" onClick={() => this.setState({ addModal: true })} size="small">添加</Button>,
                                    <Button icon="delete" onClick={this.deleteOper} size="small" style={{ marginLeft: '10px' }}>删除</Button>,
                                    <div style={{ marginTop: '20px' }}>
                                        <Table
                                            dataSource={selList}
                                            columns={columns}
                                            pagination={false}
                                            rowSelection={rowSelection}
                                            rowKey="id"
                                        />
                                    </div>,
                                ] : null}
                                <Modal
                                    visible={addModal}
                                    onCancel={() => this.setState({ addModal: false })}
                                    onOk={this.addOper}
                                    title="选择运营商"
                                    width={700}
                                    footer={[
                                        <Button key="back" onClick={() => this.setState({ addModal: false })}>取消</Button>,
                                        <Button key="submit" type="primary" onClick={this.addOper}>添加</Button>,
                                    ]}
                                ><OperTable select={this.select} selectedRowKeys={selectedRowKeys} /></Modal>
                            </FormItem>
                        </Col>
                    </Row>
                </Card>
            </Form >
        );
    }
}

const DeliveryForm = Form.create()(Delivery);

export default connect(({ cardCoupons }) => ({ cardCoupons }))(DeliveryForm);
