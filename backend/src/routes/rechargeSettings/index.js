/**
 * 充值设定
 */
import React from 'react';
import { connect } from 'dva';
import { Tag, InputNumber, Modal, Button, Form, Col, Row, message } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';
import { dele } from '../../services/rechargeSettings';
import { isSuccess } from '../../configs/error';

const FormItem = Form.Item;

@shouldComponentUpdate
class RechargeSettings extends React.Component {

	state = {
		modalVisible: false
	}

    componentWillMount() {
        const { dispatch } = this.props;
        dispatch({
            type: 'rechargeSettings/query'
        });
	}

	onChange = (value) => {
        const { dispatch } = this.props;
        dispatch({
            type: 'rechargeSettings/querySuccess',
            payload: {
                inputValue: value
            }
        });
    }

    add = () => {
        const { dispatch } = this.props;
        dispatch({
            type: 'rechargeSettings/add',
            payload: {

            }
        });
    }

    async dele(id) {
		const res = await dele(id);
		this.setState({ modalVisible: false });
        if (isSuccess(res)) {
            message.success('删除成功');
            const { dispatch } = this.props;
            dispatch({
                type: 'rechargeSettings/query'
            });
        }
	}

	showModal = id => {
		this.deleteId = id;
		this.setState({ modalVisible: true });
	}

    render() {
		const { tags, inputValue } = this.props.rechargeSettings;
		const { modalVisible } = this.state;
        return (
            <div className="content-inner">
                <Form>
                    <Row gutter={16}>
                        <Col span={8}><FormItem label="移动端充值设定（最多6个）" hasFeedback >
                            <InputNumber style={{ width: 200 }} value={inputValue} placeholder="请输入充值金额" onChange={this.onChange} />
                            <Button style={{ marginTop: 12 }} icon="plus" type="primary" onClick={this.add}icon="plus" className="opt-but">添加</Button>
                        </FormItem></Col>
                    </Row>
                </Form>
                <div>
                    {
                        tags.map((tag) => {
                            return (
                                <Tag closable onClose={(e) => { e.preventDefault(); this.showModal(tag.id); }}>
                                    {tag.money}
                                </Tag>
                            );
                        })
                    }
                </div>
				<Modal
					title="删除该设定"
					visible={modalVisible}
					onOk={() => this.dele(this.deleteId)}
					onCancel={() => this.setState({ modalVisible: false })}
				>
					确定要删除该设定吗？
				</Modal>
            </div >
        );
    }

}

const BaseForm = Form.create()(RechargeSettings);

export default connect(
    ({ rechargeSettings, loading }) => ({ rechargeSettings, loading })
)(BaseForm);
