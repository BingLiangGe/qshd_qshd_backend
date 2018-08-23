/**
 * 充值设定
 */
import React from 'react';
import { connect } from 'dva';
import { InputNumber, Button, Form, Row, Input, Icon } from 'antd';
import shouldComponentUpdate from '../../components/decorator/shouldComponentUpdate';

const FormItem = Form.Item;

const sty = {
	icon: {
		fontSize: '16px',
		marginLeft: '0.5em'
	}
};

@shouldComponentUpdate
class RechargeSettings extends React.Component {
    componentWillMount() {
		const { dispatch } = this.props;
        dispatch({ type: 'rechargeSettings/query' });
	}

	onChange = rate => {
        const { dispatch } = this.props;
        dispatch({
            type: 'rechargeSettings/querySuccess',
            payload: {
                rate
            }
        });
	}

	moneyChange = (i, e) => {
		const { dispatch } = this.props;
        dispatch({
            type: 'rechargeSettings/moneyChange',
            payload: {
				index: i,
				value: e.target.value,
				key: e.target.name
            }
        });
	}

    add = () => {
        const { dispatch } = this.props;
        dispatch({ type: 'rechargeSettings/add' });
    }

    remove(i) {
		const { dispatch } = this.props;
		dispatch({
			type: 'rechargeSettings/remove',
			payload: i
		});
	}

	cancel = () => {
		this.props.dispatch({ type: 'rechargeSettings/cancel' });
	}

	save = () => {
		this.props.dispatch({ type: 'rechargeSettings/save' });
	}

	renderInput = (set, i) => {
		return (
			<div key={set.id} style={{ marginBottom: '1em' }}>
				<Input
					style={{ width: 200 }}
					value={set.rechargeMoney}
					placeholder="充值金额"
					onChange={e => this.moneyChange(i, e)}
					addonBefore="充值"
					addonAfter="元"
					name="rechargeMoney"
				/>
				<Input
					style={{ width: 200 }}
					value={set.discountMoney}
					placeholder="赠送金额"
					onChange={e => this.moneyChange(i, e)}
					addonBefore="赠送"
					addonAfter="元"
					name="discountMoney"
				/>
				<Icon type="minus-square-o" className="cursor" onClick={() => this.remove(i)} style={sty.icon} />
			</div>
		);
	}

    render() {
		const { details, rate } = this.props;
        return (
            <div className="content-inner">
                <Form>
                    <Row gutter={16} id="rechargeSettings">
						<FormItem label="移动端充值设定" hasFeedback >
							{details.map(this.renderInput)}
							<Button onClick={this.add} icon="plus" className="opt-but">添加</Button>
						</FormItem>
                    </Row>
					<Row>
						<FormItem label="自定义金额优惠设置" hasFeedback >
							<span>每充值 1元 赠送：</span>
							<InputNumber style={{ width: 100 }} value={rate} placeholder="赠送金额" onChange={this.onChange} />
							<span>元</span>
						</FormItem>
					</Row>
					<Row>
						<Button type="primary" style={{ marginRight: '1em' }} onClick={this.save}>保存</Button>
						<Button onClick={this.cancel}>取消</Button>
					</Row>
                </Form>
            </div >
        );
    }

}

const BaseForm = Form.create()(RechargeSettings);

export default connect(
    ({ rechargeSettings }) => ({ ...rechargeSettings })
)(BaseForm);
