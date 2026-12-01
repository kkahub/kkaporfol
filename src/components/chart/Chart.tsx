"use client";

import { useEffect, useState } from "react";

import { asyncCountries } from "@modules/chartSlice";
import { useAppDispatch, useAppSelector } from "@modules/hooks";
import { BasicFade } from "@styles/motion";
import { motion } from "framer-motion";
import sampleSize from "lodash/sampleSize";
import Link from "next/link";

import BarChart from "@/components/chart/Bar";
import { DataProps } from "@/types/chart";

export default function Chart() {
	const dispatch = useAppDispatch();
	const { countries, isLoading } = useAppSelector((state) => state.chartReducer);
	const [randomChartData, setRandomChartData] = useState<DataProps[]>([]);
	const count = 7;

	useEffect(() => {
		dispatch(asyncCountries());
	}, [dispatch]);

	useEffect(() => {
		setRandomChartData(sampleSize(countries, count));
	}, [countries]);

	return (
		<>
			<motion.h2 className='title' variants={BasicFade} initial='hide' animate='show' custom={0.2}>
				Chart(D3.js)
			</motion.h2>
			{isLoading !== "rejected" && randomChartData.length > 0 && (
				<motion.p className='title_desc' variants={BasicFade} initial='hide' animate='show' custom={0.4}>
					{countries.length}개 국가 중 {randomChartData.length}개를 무작위로 골라 인구수를 그래프로 그렸습니다.
					<br />
					그래프 바에 마우스를 올리면 정보가 표시됩니다.
				</motion.p>
			)}
			<motion.div className='title_desc skill_point' variants={BasicFade} initial='hide' animate='show' custom={0.4}>
				<p>
					<b>핵심 기술</b>
				</p>
				<motion.ul className='pill_group' variants={BasicFade} initial='hide' animate='show' custom={0.6}>
					<motion.li>D3.js</motion.li>
					<motion.li>SVG</motion.li>
					<motion.li>반응형</motion.li>
					<motion.li>styled-components</motion.li>
					<motion.li>Redux</motion.li>
					<motion.li>Redux-Toolkit</motion.li>
					<motion.li>Typescript</motion.li>
				</motion.ul>
			</motion.div>
			<motion.p className='title_desc' variants={BasicFade} initial='hide' animate='show' custom={0.6}>
				<b>데이터 출저</b>
				<Link href='https://restcountries.com' target='_blank' rel='noopener noreferrer' passHref className='link'>
					https://restcountries.com
				</Link>
			</motion.p>
			<motion.p className='title_desc' variants={BasicFade} initial='hide' animate='show' custom={0.6}>
				<b>Github</b>
				<Link href='https://github.com/kkahub/kkaporfol/blob/main/src/components/chart/Bar.tsx' target='_blank' rel='noopener noreferrer' passHref className='link'>
					코드 소스 보기
				</Link>
			</motion.p>
			{isLoading === "rejected" && <p role='alert'>국가 데이터를 불러오지 못했습니다.</p>}
			{isLoading === "fulfilled" && countries.length === 0 && <p role='status'>표시할 국가 데이터가 없습니다.</p>}
			{isLoading !== "rejected" && randomChartData.length > 0 && <BarChart data={randomChartData} />}
		</>
	);
}
