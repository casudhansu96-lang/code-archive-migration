import { describe, it, expect } from 'vitest';
import { aggregate, resolveProperties, isServiceUrl, reportRange } from '@/lib/search-report';
describe('Service page reporting',()=>{
 it('tracks only the five actual service pages',()=>{expect(isServiceUrl('https://www.sambhranta.com/services/construction-chennai')).toBe(true);expect(isServiceUrl('https://www.sambhranta.com/about')).toBe(false);expect(isServiceUrl('https://other.com/services/construction-chennai')).toBe(false);});
 it('retains all matching verified properties without choosing one',()=>{expect(resolveProperties([{siteUrl:'sc-domain:sambhranta.com'},{siteUrl:'https://www.sambhranta.com/'},{siteUrl:'https://www.sambhranta.com/',permissionLevel:'siteUnverifiedUser'},{siteUrl:'https://sambhranta.com/'},{siteUrl:'sc-domain:not-sambhranta.com'}])).toEqual(['sc-domain:sambhranta.com','https://www.sambhranta.com/']);});
 it('weights position by impressions and calculates CTR from totals',()=>{expect(aggregate([{keys:[],clicks:10,impressions:100,ctr:.1,position:2},{keys:[],clicks:0,impressions:300,ctr:0,position:10}])).toEqual({clicks:10,impressions:400,ctr:.025,position:8});expect(aggregate([]).position).toBeNull();});
 it('uses complete reporting days rather than today',()=>{expect(reportRange(new Date('2026-11-20T12:11:00Z'),28)).toEqual({startDate:'2026-10-21',endDate:'2026-11-17'});});
});