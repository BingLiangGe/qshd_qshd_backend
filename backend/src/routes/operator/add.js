/**
 * 添加运营商
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, Form, Radio, message, Select } from 'antd';
import { bindingAccountList, create } from '../../services/operator';
import { isSuccess } from '../../configs/error';
import { fetchHelper } from '../../utils/util';
import UserForm from '../sysUser/form';
import BaseInfo from './baseInfo';
import s from './add.less';
const FormItem = Form.Item;
const RadioGroup = Radio.Group;

class OperatorAdd extends Component {

	state = {
		hasAccount: false,
		userId: null,
		userList: [],
		userError: ''
	}

	async componentWillMount() {
		const res = await bindingAccountList();
		if (isSuccess(res)) {
			this.setState({ userList: res.data });
		}
	}

	finish = async () => {
		if (fetchHelper.fetching('operatorAdd')) return;
		const { userList, userId, hasAccount } = this.state;
		const baseData = this.base.getValue();
		this.base.validateFields((errors) => {
			if (errors) {
				return;
			}

			baseData.bindingExistAccount = hasAccount * 1;
			if (hasAccount) {
				const user = userList.find(u => u.id === userId);
				if (!user) {
					this.setState({ userError: '请选择已有账号' });
					return;
				}
				baseData.bindingAccountId = userId;
				this.save(baseData);
			} else {
				const userData = this.form.getValue();
				this.form.validateFields(async (errors) => {
					if (errors) {
						return;
					}
					baseData.user = userData;
					this.save(baseData);
				});
			}
		});
	}

	async save(baseData) {
		const res = await create(baseData);
		fetchHelper.unfetching('operatorAdd');
		if (isSuccess(res)) {
			window.history.back();
		}
	}

	render() {
		const { hasAccount, userId, userList, userError } = this.state;
		const { roles } = this.props;
		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>添加运营商</h2>
					<div className={s.right}>
						<Button type="primary" onClick={this.finish}>保存</Button>
						<Button onClick={() => window.history.back()}>取消</Button>
					</div>
					<div>
						<h3>基本信息</h3>
						<BaseInfo ref={d => this.base = d} />
					</div>
					<div>
						<h3>系统账号信息</h3>
						<FormItem label="是否有系统账号" required>
							<RadioGroup onChange={e => this.setState({ hasAccount: e.target.value })} value={hasAccount}>
								<Radio value>有</Radio>
								<Radio value={false}>无</Radio>
							</RadioGroup>
						</FormItem>
					</div>
					<div>
						{!hasAccount ?
							<UserForm
								item={{
									ext: {},
									isEnable: 1,
									roleIds: []
								}}
								roles={roles.filter(_=> _.roleName === "运营商")}
								ref={d => d ? this.form = d : null}
							/> :
							<FormItem label="绑定已有账号" required help={userError} validateStatus={userError ? 'error' : null}>
								<Select value={userId} style={{ width: 200 }} onChange={userId => this.setState({ userId, userError: '' })}>
									{userList.map(u => <Option value={u.id} key={u.id}>{u.username}</Option>)}
								</Select>
							</FormItem>
						}
					</div>
				</div>
			</div>
		);
	}
}

export default connect(
	({ operator, sysRole }) => ({ operator, roles: sysRole.list })
)(OperatorAdd);
