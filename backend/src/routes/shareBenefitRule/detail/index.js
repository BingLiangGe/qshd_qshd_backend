import React from 'react';
import moment from 'moment';
import _ from 'lodash';
import { Button, message } from 'antd';
import { randomStr, fetchHelper } from '../../../utils/util';
import { getDeviceByUser } from '../../../services/device';
import { update, create, detail as queryDatail } from '../../../services/shareBenefitRule';
import { isSuccess } from '../../../configs/error';
import Table from '../../../components/table';
import s from '../../operator/add.less';
import BaseInfo from './baseInfo';
import Rule from './rule';
import { connect } from 'dva';
// import showSecondBread from '../../../components/decorator/showSecondBread';

const styles = {
	add: {
		marginLeft: '1em'
	}
};

@connect()
// @showSecondBread('分润规则详情')
class Detail extends Table {
	state = {
		...this.state,
		detail: {
			ruleDetailDtoList: [
				{
					ruleDetailDeviceDtoList: [],
					ruleDetailName: '规则1',
					sharePercentage: 0,
					shareType: 'ALL',
					key: randomStr(),
				}
			]
		},
		selectedSno: []// 所有已经被移入的设备sno
	}

	data = null
	rule = {}

	async componentWillMount() {
		// 获取详情
		const { params: { id } } = this.props;
		if (id !== 'new') {
			// 请求详情
			const res = await queryDatail(id);
			if (isSuccess(res)) {
				const detail = res.data;
				// const { ruleDetailDtoList } = detail;
				// const t = ruleDetailDtoList.find(r => r.devicePercentageRange);
				detail.startTime = moment(detail.startTime);
				this.data = _.cloneDeep(detail);
				this.setState({
					detail,
					// devicePercentageRange: t ? t.devicePercentageRange : { max: 100, min: 0 },
					selectedSno: this.countSelectedSno(detail)
				}, this.query);
			}
		}
	}

	onOperatorChange = async (operator) => {
		this.setState(
			{
				detail: {
					operatorId: operator.id,
					operatorName: operator.name,
					sysAccountId: operator.sysAccountId,
					ruleDetailDtoList: [
						{
							ruleDetailDeviceDtoList: [],
							ruleDetailName: '规则1',
							sharePercentage: 0,
							shareType: 'ALL',
							key: randomStr()
						}
					]
				},
				selectedSno: []// 所有已经被移入的设备sno
			},
			this.query
		);
	}

	queryData(data) {
		// 调用请求
		return getDeviceByUser(data);
	}

	merge() {
		const { current, size, detail } = this.state;
		return { current, size, query: { sysAccountId: detail.sysAccountId } };
	}

	finish = async () => {
		if (fetchHelper.fetching('shareBenefitRuleAdd')) return;
		const { detail } = this.state;
		const baseData = await this.base.getValue();
		if (!baseData) return;
		const data = _.cloneDeep({ ...detail, ...baseData });
		if (data.ruleId) {
			data.operatorId = detail.operatorId;
			data.operatorName = detail.operatorName;
			// data.ruleDetailDtoList.forEach(r => {
			// 	if (r.ruleDetailId) {
			// 		r.ruleDetailDeviceDtoList = r.updateRuleDetailDeviceDtoList;
			// 		delete r.updateRuleDetailDeviceDtoList;
			// 	}
			// });
		}

		for (let i = 0; i < data.ruleDetailDtoList.length; i++) {
			const rule = data.ruleDetailDtoList[i];
			await new Promise((res, ret) => {
				this.rule[i].validateFields(e => {
					if (e) ret('rule数据错误');
					res();
				});
			});
			if (rule.shareType === 'SINGLE' && (!rule.ruleDetailDeviceDtoList || !rule.ruleDetailDeviceDtoList.length)) {
				message.error(`${rule.ruleDetailName}请选择设备`);
				return;
			}
		}

		const res = await (data.ruleId ? update(data) : create(data));
		fetchHelper.unfetching('shareBenefitRuleAdd');
		if (isSuccess(res)) {
			message.success(data.ruleId ? '更新成功' : '新增成功');
			window.history.back();
		}
	}

	addRule = () => {
		const { detail } = this.state;
		this.setState({
			detail: {
				...detail,
				ruleDetailDtoList: [{
					ruleDetailDeviceDtoList: [],
					ruleDetailName: `规则${detail.ruleDetailDtoList.length + 1}`,
					sharePercentage: 0,
					shareType: 'SINGLE',
					key: randomStr()
				}].concat(detail.ruleDetailDtoList)
			}
		});
	}

	setMoveIn = (i, keys) => {
		const { detail, dataSource } = this.state;
		const rule = detail.ruleDetailDtoList[i];
		const original = _.get(detail, `ruleDetailDtoList[${i}].ruleDetailDeviceDtoList`, []);
		const list = dataSource.concat(original);
		const deviceList = keys.map(k => {
			const d = list.find(device => device.sno === k);
			return d ? {
				deviceName: d.name || d.deviceName,
				launchArea: d.launchAreaName || d.launchArea,
				sno: d.sno
			} : null;
		}).filter(d => d);
		const newDetail = {
			...detail,
			ruleDetailDtoList: detail.ruleDetailDtoList.concat()
		};
		newDetail.ruleDetailDtoList[i] = { ...rule, ruleDetailDeviceDtoList: deviceList };
		const snoList = [];
		for (let j = 0; j < newDetail.ruleDetailDtoList[i].ruleDetailDeviceDtoList.length; j++) {
			snoList.push(newDetail.ruleDetailDtoList[i].ruleDetailDeviceDtoList[j].sno);
		}
		this.setState({ detail: newDetail, selectedSno: this.countSelectedSno(newDetail) });
	}

	countSelectedSno(detail) {
		let allSno = [];
		detail.ruleDetailDtoList.forEach(r => {
			if (r.ruleDetailDeviceDtoList) {
				allSno = allSno.concat(r.ruleDetailDeviceDtoList.map(d => d.sno));
			}
		});
		return allSno;
	}

	moveIn = (i, keys) => {
		// 移入
		const { detail } = this.state;
		const rule = detail.ruleDetailDtoList[i];
		const deviceKeys = (rule.ruleDetailDeviceDtoList || []).map(d => d.sno).concat(keys); // 应该移入的sno
		this.setMoveIn(i, deviceKeys);
	}

	moveOut = (i, keys) => {
		// 移出
		const { detail } = this.state;
		const rule = detail.ruleDetailDtoList[i];
		const deviceKeys = (rule.ruleDetailDeviceDtoList || []).map(d => d.sno); // 当前已经移入的sno
		this.setMoveIn(i, deviceKeys.filter(s => !keys.includes(s)));
	}

	setData = (i, obj) => {
		const { detail } = this.state;
		const rule = detail.ruleDetailDtoList[i];
		const newDetail = {
			...detail,
			ruleDetailDtoList: detail.ruleDetailDtoList.concat()
		};
		newDetail.ruleDetailDtoList[i] = { ...rule, ...obj };
		if (obj.shareType && obj.shareType === 'ALL') {
			newDetail.ruleDetailDtoList = [{ ...rule, ...obj }];
		}
		this.setState({ detail: newDetail });
	}

	cancel = i => {
		const { detail } = this.state;
		const list = detail.ruleDetailDtoList.concat();
		if (list.length === 1) {
			message.warning('至少需要1个分润比例');
			return;
		}
		this.setMoveIn(i, []);
		list.splice(i, 1);
		this.setState({ detail: { ...detail, ruleDetailDtoList: list } });
	}

	ruleDetailNameChange = (i, value) => {
		const { detail } = this.state;
		detail.ruleDetailDtoList[i].ruleDetailName = value;
		this.setState(detail);
	}
	sharePercentageChange = (i, value) => {
		const { detail } = this.state;
		detail.ruleDetailDtoList[i].sharePercentage = value;
		this.setState(detail);
	}

	nameValidator = i => (rule, value, callback) => {
		const { detail } = this.state;
		const t = detail.ruleDetailDtoList.find((r, j) => r.ruleDetailName === value && j !== i);
		if (t) callback(t);
		else callback();
	}

	ruleRef(i) {
		return d => this.rule[i] = d;
	}

	render() {
		const { params: { id } } = this.props;
		const { detail, dataSource, selectedSno } = this.state;
		const { ruleDetailDtoList, sysAccountId } = detail;
		const single = ruleDetailDtoList.every(r => r.shareType === 'SINGLE');
		return (
			<div className="content-inner">
				<div className={s.main}>
					<h2>{id === 'new' ? '添加分润规则' : '分润规则详情'}</h2>
					<div className={s.right}>
						<Button onClick={() => window.history.back()}>返回</Button>
						<Button type="primary" onClick={this.finish}>保存</Button>
					</div>
					<div>
						<h3>填写规则信息</h3>
						<BaseInfo
							id={this.state.detail.ruleId}
							ref={d => this.base = d}
							operatorChange={this.onOperatorChange}
							data={detail}
						/>
					</div>
					<div>
						<h3>
							设置分润比例
							{
								single ? <Button type="primary" size="small" onClick={this.addRule} style={styles.add} icon="plus" className="opt-but">添加</Button> : null
							}
						</h3>
						{ruleDetailDtoList.map((r, i) => (
							<Rule
								data={r}
								pagination={this.pagination}
								devices={dataSource}
								index={i}
								moveIn={this.moveIn}
								moveOut={this.moveOut}
								setMoveIn={this.setMoveIn}
								setData={this.setData}
								selectedSno={selectedSno}
								cancel={() => this.cancel(i)}
								single={single}
								key={`${detail.operatorId}${r.ruleDetailId || r.key}`}
								ruleDetailNameChange={this.ruleDetailNameChange}
								sharePercentageChange={this.sharePercentageChange}
								nameValidator={this.nameValidator(i)}
								sysAccountId={sysAccountId}
								ref={this.ruleRef(i)}
							/>
						))}
					</div>
				</div>
			</div>
		);
	}
}

export default Detail;
