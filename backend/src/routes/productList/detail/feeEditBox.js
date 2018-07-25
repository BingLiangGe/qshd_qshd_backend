/**
 * 收费模式编辑框
 */
import React, { Component } from 'react';
import { Button, message, Select } from 'antd';
import cass from 'classnames';
import { productCommandQuery, addProductCommand, updateProductCommand, deleteProductCommand } from '../../../services/product';
import { isSuccess } from '../../../configs/error';
import css from '../../../themes/index.less';
import FeeItem, { defaultValue } from './feeItem';

const Option = Select.Option;

const styles = {
	main: {
		display: 'block',
		padding: '0',
		lineHeight: '2'
	},
	b: {
		float: 'right'
	},
	title: {
		fontSize: '18px'
	},
};

const commandType = 'SERVICE';

class ServiceEditBox extends Component {
	state = {
		data: [
			{ ...defaultValue }
		]
	}

	async componentWillMount() {
		const { productId } = this.props;
		if (productId) {
			// 获取当前产品的收费模式
			const res = await productCommandQuery({ commandType, productId });
			if (isSuccess(res)) {
				this.setState({
					data: res.data.map(d => {
						const { name, id, command, errorRange, calculateValue, clockCorrectDatapoint, isClockCorrect, refDataPoint } = d;
						let com = { special: {} };
						try {
							com = JSON.parse(command);
						} catch (error) {
							message.error(`解析收费模式${name}出错`);
						}
						const { normal, special, deviceModel } = com;
						return { name, id, normal, special, deviceModel, errorRange, calculateValue, clockCorrectDatapoint, isClockCorrect, refDataPoint };
					})
				});
			}
		}
	}

	add = () => {
		// 添加
		const { data } = this.state;
		this.setState({
			data: [{ ...defaultValue }].concat(data)
		});
	}

	save = async data => {
		const { deviceModel, normal, special, id, ...other } = data;
		const newCommand = {
			...other,
			command: JSON.stringify({ deviceModel, normal, special }),
			commandType,
			productId: this.props.productId,
		};
		let res = null;
		if (id) {
			// 修改
			newCommand.id = data.id;
			delete newCommand.commandType;
			res = await updateProductCommand(newCommand);
		} else {
			// 新增
			res = await addProductCommand(newCommand);
		}
		if (isSuccess(res)) this.componentWillMount();
	}

	delete = async id => {
		// 删除
		const { data } = this.state;
		const res = await deleteProductCommand(id);
		if (isSuccess(res)) {
			message.success('删除成功');
			this.setState({ data: data.filter(d => d.id !== id) });
		}
	}

	cancel = index => {
		const { data } = this.state;
		this.setState({
			data: data.filter((d, i) => i !== index)
		});
	}

	render() {
		const { data } = this.state;
		const { show, dataPoint } = this.props;
		styles.main.display = show ? 'block' : 'none';
		return (
			<div style={styles.main}>
				<div className={cass(css.layout, css.lr)}>
					<div>设置收费类型</div>
					<div className={css.right}>
						<Button style={styles.b} onClick={this.add} icon="plus" className="opt-but">添加</Button>
					</div>
				</div>
				<div style={styles.box}>
					{data.map((d, i) => (
						<FeeItem
							key={d.id}
							index={i}
							dataPoint={dataPoint}
							data={d}
							save={this.save}
							delete={this.delete}
							cancel={this.cancel}
						/>
					))}
				</div>
			</div>
		);
	}
}

ServiceEditBox.propTypes = {

};

export default ServiceEditBox;
