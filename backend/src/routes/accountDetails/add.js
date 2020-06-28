/**
 * 添加企业账户
 */
import React, { Component } from 'react';
import { connect } from 'dva';
import { Button, Form, Radio, Select, message } from 'antd';
import { bindingAccountList, create, update, detail } from '../../services/accountDetails';
import { isSuccess } from '../../configs/error';
import { fetchHelper } from '../../utils/util';
import UserForm from './form';
import BaseInfo from './baseInfo';
import s from './add.less';
const FormItem = Form.Item;
const RadioGroup = Radio.Group;

class AgentAdd extends Component {

	state = {
		hasAccount: true,
		userId: null,
		userList: [],
		userError: '',
		curCompany: {}
	}

	async componentWillMount() {
		const res = await bindingAccountList({});
		if (isSuccess(res)) {
			this.setState({ userList: res.data });
		}
	}

	finish = async () => {
		if (fetchHelper.fetching('agentAdd')) return;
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
				baseData.sysUserId = userId;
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
		let res
		if (this.props.params.id) {
			res = await update(baseData)
		} else {
			res = await create(baseData)
		}
		fetchHelper.unfetching('agentAdd');
		if (isSuccess(res)) {
			window.history.back();
		}
	}
	componentDidMount(prevProps) {
		if (this.props.params.id) {
			this.getMsg()
		}
	}
	async getMsg() {
		const _this = this
		const { params: { id } } = _this.props;
		let paramsid = {
			companyId: id
		}
		const res = await detail(paramsid);
		if (isSuccess(res)) {
			const curCompany = res.data
			curCompany.areaArr = [curCompany.province, curCompany.city]
			curCompany.id = id
			this.setState({ curCompany, userId: curCompany.sysUserId })
		}
	}


	render() {
		const { hasAccount, userId, userList, userError, curCompany } = this.state;
		const { roles } = this.props;
		const isEdit = !!this.props.params.id

		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>{isEdit ? '编辑企业' : '添加企业'}</h2>
					<div className={s.right}>
						<Button type="primary" onClick={this.finish}>保存</Button>
						<Button onClick={() => window.history.back()}>取消</Button>
					</div>
					<div>
						<h3>基本信息</h3>
						<BaseInfo ref={d => this.base = d} data={curCompany} isEdit={isEdit}/>
					</div>
					<div>
						<h3>系统账号信息</h3>
						<FormItem label="是否有系统账号" required>
							<RadioGroup onChange={e => this.setState({ hasAccount: e.target.value })} value={hasAccount}>
								<Radio value>有</Radio>
								{/*<Radio value={false}>无</Radio>*/}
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
								roles={roles}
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
	({ accountDetails, sysRole }) => ({ accountDetails, roles: sysRole.list })
)(AgentAdd);
